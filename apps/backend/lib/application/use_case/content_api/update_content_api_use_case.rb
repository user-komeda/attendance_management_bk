# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module ContentApi
      class UpdateContentApiUseCase < ContentApiBaseUseCase
        include AutoInject[
                  content_api_repository: CONTENT_API_REPOSITORY,
                  content_api_service: CONTENT_API_SERVICE,
                  transaction_manager: TRANSACTION_MANAGER
                ]

        # @rbs!
        #   attr_reader content_api_repository: Domain::Repository::ContentApi::ContentApiRepository
        #   attr_reader content_api_service: Domain::Service::ContentApi::ContentApiService
        #   attr_reader transaction_manager: Infrastructure::Transaction::TransactionManager

        # @rbs (arg: ::Application::Dto::ContentApi::UpdateContentApiWithFieldsInputDto) -> ::Application::Dto::ContentApi::ContentApiWithFieldsDto
        def invoke(arg:)
          transaction_manager.run do
            content_api = fetch_and_validate_target!(arg: arg)
            updated_entity = build_updated_entity(content_api: content_api, arg: arg)
            save_and_response(updated_entity: updated_entity)
          end
        end

        private

        # @rbs (arg: ::Application::Dto::ContentApi::UpdateContentApiWithFieldsInputDto) -> untyped
        def fetch_and_validate_target!(arg:)
          content_api = find_content_api!(content_api_repository: content_api_repository, id: arg.id)
          work_space = find_workspace_by_slug!(content_api_service: content_api_service,
                                               work_space_slug: arg.work_space_id)
          validate_content_api_workspace!(content_api: content_api, work_space: work_space)
          validate_uniqueness!(content_api: content_api, arg: arg)
          content_api
        end

        # @rbs (content_api: untyped, arg: ::Application::Dto::ContentApi::UpdateContentApiWithFieldsInputDto) -> void
        def validate_uniqueness!(content_api:, arg:)
          validate_endpoint_uniqueness!(
            content_api_service: content_api_service,
            work_space_id: content_api.work_space_id.value,
            endpoint: arg.content_api.endpoint,
            exclude_id: arg.id
          )
          validate_field_id_uniqueness!(
            content_api_service: content_api_service,
            field_ids: arg.fields.map(&:field_id)
          )
        end

        # @rbs (content_api: untyped, arg: ::Application::Dto::ContentApi::UpdateContentApiWithFieldsInputDto) -> ::Domain::Entity::ContentApi::ContentApiEntity
        def build_updated_entity(content_api:, arg:)
          fields = arg.fields.map { |field| field.convert_to_entity(content_api_id: arg.id) }
          ::Domain::Entity::ContentApi::ContentApiEntity.build_with_id(
            id: arg.id,
            work_space_id: content_api.work_space_id.value,
            name: arg.content_api.name,
            endpoint: arg.content_api.endpoint,
            api_type: arg.content_api.api_type,
            fields: fields
          )
        end

        # @rbs (updated_entity: ::Domain::Entity::ContentApi::ContentApiEntity) -> ::Application::Dto::ContentApi::ContentApiWithFieldsDto
        def save_and_response(updated_entity:)
          result_entity = content_api_repository.update(content_api_entity: updated_entity)
          CONTENT_API_WITH_FIELDS_DTO.build(content_api_entity: result_entity, field_entities: result_entity.fields)
        end
      end
    end
  end
end
