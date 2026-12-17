# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module WorkSpace
      class UpdateWorkSpaceUseCase < WorkSpaceBaseUseCase
        include AutoInject[
                  work_space_repository: WORK_SPACE_REPOSITORY,
                  work_space_service: WORK_SPACE_SERVICE,
                  transaction_manager: TRANSACTION_MANAGER
                ]

        # @rbs!
        #   attr_reader work_space_repository: Domain::Repository::WorkSpace::WorkSpaceRepository
        #   attr_reader work_space_service: Domain::Service::WorkSpace::WorkSpaceService
        #   attr_reader transaction_manager: Infrastructure::Transaction::TransactionManager

        # @rbs (arg: ::Application::Dto::WorkSpace::UpdateWorkSpaceInputDto) -> ::Application::Dto::WorkSpace::WorkSpaceDto
        def invoke(arg:)
          transaction_manager.run do
            work_space = fetch_workspace(id: arg.id)
            validate_uniqueness!(new_slug: arg.slug, current_slug: work_space.slug)

            updated_workspace = update_workspace(work_space: work_space, input_dto: arg)
            build_dto(workspace: updated_workspace)
          end
        end

        private

        def update_workspace(work_space:, input_dto:)
          work_space.change(change_name: input_dto.name, change_slug: input_dto.slug)
          work_space_repository.update(workspace_entity: work_space)
        end

        def build_dto(workspace:)
          WORK_SPACE_DTO.build(work_space_entity: workspace)
        end

        def fetch_workspace(id:)
          work_space = work_space_repository.find_by_slug(slug: id)
          raise ::Application::Exception::NotFoundException.new(message: 'workspace not found') unless work_space

          work_space
        end

        def validate_uniqueness!(new_slug:, current_slug:)
          return if new_slug == current_slug

          return unless work_space_service.exists_by_slug?(slug: new_slug)

          raise ::Application::Exception::DuplicatedException.new(message: 'workspace already exists')
        end

        def validate_uniqueness(new_slug:, current_slug:)
          validate_uniqueness!(new_slug: new_slug, current_slug: current_slug)
        end
      end
    end
  end
end
