# frozen_string_literal: true

# rbs_inline: enabled

module Infrastructure
  module Repository
    module WorkSpace
      class WorkSpaceRepository < WorkSpaceBaseRepository
        include AutoInject[
                  rom_repository: ROM_REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader rom_repository: Infrastructure::Repository::Rom::WorkSpace::WorkSpaceRomRepository

        # @rbs (workspace_ids: Array[String]) -> Array[Domain::Entity::WorkSpace::WorkSpaceEntity]
        def find_by_ids(workspace_ids:)
          work_spaces = rom_repository.find_by_ids(workspace_ids: workspace_ids)
          work_spaces.map(&:to_domain)
        end

        # rubocop:disable all
        # @rbs (workspace_ids: Array[String], page: Integer, per_page: Integer, search_query: String?) -> Hash[Symbol, untyped]
        # rubocop:enable all
        def find_by_ids_with_pagination(workspace_ids:, page:, per_page:, search_query: nil)
          result = rom_repository.find_by_ids_with_pagination(
            workspace_ids: workspace_ids, page: page, per_page: per_page, search_query: search_query
          )
          {
            data: result[:data].map(&:to_domain),
            total_count: result[:total_count]
          }
        end

        # @rbs (slug: String) -> Domain::Entity::WorkSpace::WorkSpaceEntity?
        def find_by_slug(slug:)
          workspace = rom_repository.find_by_slug(slug: slug)
          workspace&.to_domain
        end

        # @rbs (id: String) -> Domain::Entity::WorkSpace::WorkSpaceEntity?
        def get_by_id(id:)
          workspace = rom_repository.rom_get_by_id(id: id)
          workspace&.to_domain
        end

        # @rbs (workspace_entity: Domain::Entity::WorkSpace::WorkSpaceEntity) -> Domain::Entity::WorkSpace::WorkSpaceEntity
        def create(workspace_entity:)
          created_workspace = rom_repository.rom_create(
            workspace_entity: WORKSPACE_ENTITY.build_from_domain_entity(
              workspace_entity: workspace_entity
            )
          )
          WORKSPACE_ENTITY.struct_to_domain(struct: created_workspace)
        end

        # @rbs (workspace_entity: Domain::Entity::WorkSpace::WorkSpaceEntity) -> Domain::Entity::WorkSpace::WorkSpaceEntity
        def update(workspace_entity:)
          updated_workspace = rom_repository.rom_update(
            workspace_entity: WORKSPACE_ENTITY.build_from_domain_entity(
              workspace_entity: workspace_entity
            )
          )
          WORKSPACE_ENTITY.struct_to_domain(struct: updated_workspace)
        end

        # @rbs (id: String) -> String
        def delete_by_id(id:)
          rom_repository.rom_delete(id: id).id
        end
      end
    end
  end
end
