# frozen_string_literal: true

# rbs_inline: enabled

module Presentation
  module Controller
    module ContentApi
      class ContentApiController < ContentApiControllerBase
        include AutoInject[
                  get_detail_content_api_use_case: Constant::ContainerKey::ApplicationKey::CONTENT_API_USE_CASE[:get_detail].key,
                  create_content_api_use_case: Constant::ContainerKey::ApplicationKey::CONTENT_API_USE_CASE[:create_content_api].key,
                  update_content_api_use_case: Constant::ContainerKey::ApplicationKey::CONTENT_API_USE_CASE[:update_content_api].key,
                  delete_content_api_use_case: Constant::ContainerKey::ApplicationKey::CONTENT_API_USE_CASE[:delete_content_api].key
                ]

        # @rbs!
        #   attr_reader get_detail_content_api_use_case: Application::UseCase::ContentApi::GetDetailContentApiUseCase
        #   attr_reader create_content_api_use_case: Application::UseCase::ContentApi::CreateContentApiUseCase
        #   attr_reader update_content_api_use_case: Application::UseCase::ContentApi::UpdateContentApiUseCase
        #   attr_reader delete_content_api_use_case: Application::UseCase::ContentApi::DeleteContentApiUseCase

        # @rbs (String id) -> Hash[Symbol, untyped]
        def show(id)
          raise ArgumentError if ::UtilMethod.nil_or_empty?(id)

          content_api_with_fields = get_detail_content_api_use_case.invoke(arg: id)
          CONTENT_API_WITH_FIELDS_RESPONSE.build(content_api_with_fields: content_api_with_fields)
        end

        # @rbs (Hash[Symbol, untyped] params) -> Hash[Symbol, untyped]
        def create(params)
          create_request = build_request(params, CREATE_REQUEST)
          content_api_with_fields = create_content_api_use_case.invoke(arg: create_request.convert_to_dto)

          CONTENT_API_WITH_FIELDS_RESPONSE.build(content_api_with_fields: content_api_with_fields)
        end

        # @rbs (Hash[Symbol, untyped] params, String id) -> Hash[Symbol, untyped]
        def update(params, id)
          raise ArgumentError if ::UtilMethod.nil_or_empty?(id)

          params[:id] = id
          update_request = build_request(params, UPDATE_REQUEST)
          content_api_with_fields = update_content_api_use_case.invoke(arg: update_request.convert_to_dto)

          CONTENT_API_WITH_FIELDS_RESPONSE.build(content_api_with_fields: content_api_with_fields)
        end

        # @rbs (String id, String work_space_id) -> void
        def destroy(id, work_space_id)
          raise ArgumentError if ::UtilMethod.nil_or_empty?(id)

          delete_content_api_use_case.invoke(arg: id, work_space_id: work_space_id)
        end
      end
    end
  end
end
