# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module WorkSpace
      class CreateWorkSpaceUseCase < WorkSpaceBaseUseCase
        include AutoInject[
                  work_space_service: WORK_SPACE_SERVICE,
                  work_space_repository: WORK_SPACE_REPOSITORY,
                  member_ships_repository: MEMBER_SHIPS_REPOSITORY,
                  transaction_manager: TRANSACTION_MANAGER
                ]

        # @rbs!
        #   attr_reader work_space_service: Domain::Service::WorkSpace::WorkSpaceService
        #   attr_reader work_space_repository: Domain::Repository::WorkSpace::WorkSpaceRepository
        #   attr_reader member_ships_repository: Domain::Repository::WorkSpace::MemberShipsRepository
        #   attr_reader transaction_manager: Infrastructure::Transaction::TransactionManager

        # @rbs (arg: ::Application::Dto::WorkSpace::CreateWorkSpaceInputDto) -> ::Application::Dto::WorkSpace::WorkSpaceWithMemberShipsDto
        def invoke(arg:)
          user_id = ContextHelper.get_context(:auth_context)[:user_id]

          transaction_manager.run do
            validate_uniqueness!(slug: arg.slug)

            created_workspace = create_workspace(input_dto: arg)
            created_member_ships = create_memberships(
              input_dto: arg,
              user_id: user_id,
              workspace_id: created_workspace.id.value
            )

            content_apis = [] # : Array[::Domain::Entity::WorkSpace::ContentApiEntity]

            WORK_SPACE_WITH_MEMBER_SHIPS_DTO.build(work_space_entity: created_workspace,
                                                   member_ships: [created_member_ships],
                                                   content_apis: content_apis)
          end
        end

        private

        # @rbs (slug: String) -> void
        def validate_uniqueness!(slug:)
          return unless work_space_service.exists_by_slug?(slug: slug)

          raise ::Application::Exception::DuplicatedException.new(message: 'workspace already exists')
        end

        # @rbs (input_dto: ::Application::Dto::WorkSpace::CreateWorkSpaceInputDto) -> ::Domain::Entity::WorkSpace::WorkSpaceEntity
        def create_workspace(input_dto:)
          work_space_repository.create(workspace_entity: input_dto.convert_to_entity)
        end

        # rubocop:disable all
        # @rbs (input_dto: ::Application::Dto::WorkSpace::CreateWorkSpaceInputDto, user_id: String, workspace_id: String) -> ::Domain::Entity::WorkSpace::MemberShipsEntity
        # rubocop:enable all
        def create_memberships(input_dto:, user_id:, workspace_id:)
          member_ships_repository.create(member_ships_entity: input_dto.create_member_ships_entity(
            user_id: user_id, workspace_id: workspace_id
          ))
        end
      end
    end
  end
end
