# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module ContentApi
      class DeleteContentApiUseCase < ContentApiBaseUseCase
        include AutoInject[
                  content_api_repository: CONTENT_API_REPOSITORY,
                  content_api_service: CONTENT_API_SERVICE,
                  transaction_manager: TRANSACTION_MANAGER
                ]

        # @rbs!
        #   attr_reader content_api_repository: Domain::Repository::ContentApi::ContentApiRepository
        #   attr_reader content_api_service: Domain::Service::ContentApi::ContentApiService
        #   attr_reader transaction_manager: Infrastructure::Transaction::TransactionManager

        # @rbs (arg: String, work_space_id: String) -> void
        def invoke(arg:, work_space_id:)
          transaction_manager.run do
            content_api_entity = find_content_api!(content_api_repository: content_api_repository, id: arg)
            work_space = find_workspace_by_slug!(content_api_service: content_api_service,
                                                 work_space_slug: work_space_id)
            validate_content_api_workspace!(content_api: content_api_entity, work_space: work_space)

            content_api_repository.delete_by_id(id: arg)
          end
        end
      end
    end
  end
end
