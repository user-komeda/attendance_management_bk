# frozen_string_literal: true

# rbs_inline: enabled

module Domain
  module Repository
    module WorkSpace
      class MemberShipsRepository < MemberShipsRepositoryBase
        include AutoInject[
                  infra_repository: REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader infra_repository: Infrastructure::Repository::WorkSpace::MemberShipsRepository

        # @rbs (user_id: String) -> Array[Array[String]]
        def work_space_ids_via_membership_by_user_id(user_id:)
          infra_repository.work_space_ids_via_membership_by_user_id(user_id: user_id)
        end

        # @rbs (member_ships_entity: Domain::Entity::WorkSpace::MemberShipsEntity) -> Domain::Entity::WorkSpace::MemberShipsEntity
        def create(member_ships_entity:)
          infra_repository.create(member_ships_entity: member_ships_entity)
        end

        # @rbs (work_space_id: String) -> Array[Domain::Entity::WorkSpace::MemberShipsEntity]
        def get_by_work_space_id(work_space_id:)
          infra_repository.get_by_work_space_id(work_space_id: work_space_id)
        end
      end
    end
  end
end
