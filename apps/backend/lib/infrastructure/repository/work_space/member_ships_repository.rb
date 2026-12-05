# frozen_string_literal: true

# rbs_inline: enabled

module Infrastructure
  module Repository
    module WorkSpace
      class MemberShipsRepository < MemberShipsBaseRepository
        include AutoInject[
                  rom_repository: ROM_REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader rom_repository: Infrastructure::Repository::Rom::WorkSpace::MemberShipsRomRepository

        # @rbs (user_id: String) -> Array[Array[String]]
        def work_space_ids_via_membership_by_user_id(user_id:)
          rom_repository.work_space_ids_via_membership_by_user_id(user_id: user_id)
        end

        # @rbs (member_ships_entity: Domain::Entity::WorkSpace::MemberShipsEntity)
        #   -> Domain::Entity::WorkSpace::MemberShipsEntity entity
        def create(member_ships_entity:)
          created_member_ships = rom_repository.rom_create(
            MEMBER_SHIPS_ENTITY.build_from_domain_entity(
              member_ships_entity: member_ships_entity
            )
          )
          MEMBER_SHIPS_ENTITY.struct_to_domain(struct: created_member_ships)
        end

        # @rbs (work_space_id: String) -> Array[Domain::Entity::WorkSpace::MemberShipsEntity]
        def get_by_work_space_id(work_space_id:)
          member_ships = rom_repository.get_by_work_space_id(work_space_id: work_space_id)
          member_ships.map(&:to_domain)
        end
      end
    end
  end
end
