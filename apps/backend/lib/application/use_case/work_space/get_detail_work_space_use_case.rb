# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module WorkSpace
      class GetDetailWorkSpaceUseCase < WorkSpaceBaseUseCase
        include AutoInject[
                  work_space_repository: WORK_SPACE_REPOSITORY,
                  member_ships_repository: MEMBER_SHIPS_REPOSITORY,
                  content_api_repository: CONTENT_API_REPOSITORY
                ]

        # @rbs!
        #   attr_reader work_space_repository: Domain::Repository::WorkSpace::WorkSpaceRepository
        #   attr_reader member_ships_repository: Domain::Repository::WorkSpace::MemberShipsRepository
        #   attr_reader content_api_repository: Domain::Repository::WorkSpace::ContentApiRepository

        # @rbs (arg: String) -> ::Application::Dto::WorkSpace::WorkSpaceWithMemberShipsDto
        def invoke(arg:)
          work_space = find_work_space(arg)
          build_dto(work_space)
        end

        private

        # @rbs (String) -> untyped
        def find_work_space(slug)
          work_space = work_space_repository.find_by_slug(slug: slug)
          raise ::Application::Exception::NotFoundException.new(message: 'workspace not found') if work_space.nil?

          work_space
        end

        # @rbs (untyped) -> ::Application::Dto::WorkSpace::WorkSpaceWithMemberShipsDto
        def build_dto(work_space)
          work_space_id = work_space.id.value
          member_ships = member_ships_repository.get_by_work_space_id(work_space_id: work_space_id)
          content_apis = content_api_repository.get_by_work_space_id(work_space_id: work_space_id)
          WORK_SPACE_WITH_MEMBER_SHIPS_DTO.build(
            work_space_entity: work_space,
            member_ships: member_ships,
            content_apis: content_apis
          )
        end
      end
    end
  end
end
