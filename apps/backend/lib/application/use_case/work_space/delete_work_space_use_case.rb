# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module WorkSpace
      class DeleteWorkSpaceUseCase < WorkSpaceBaseUseCase
        include AutoInject[
                  work_space_repository: WORK_SPACE_REPOSITORY
                ]

        # @rbs!
        #   attr_reader work_space_repository: Domain::Repository::WorkSpace::WorkSpaceRepository

        # @rbs (arg: String) -> void
        def invoke(arg:)
          work_space = work_space_repository.find_by_slug(slug: arg)
          raise ::Application::Exception::NotFoundException.new(message: 'workspace not found') if work_space.nil?

          work_space_repository.delete_by_id(id: work_space.id.value)
        end
      end
    end
  end
end
