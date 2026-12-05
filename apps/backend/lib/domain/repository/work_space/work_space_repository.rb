# frozen_string_literal: true

# rbs_inline: enabled

module Domain
  module Repository
    module WorkSpace
      class WorkSpaceRepository < WorkSpaceRepositoryBase
        include AutoInject[
                  infra_repository: REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader infra_repository: Infrastructure::Repository::WorkSpace::WorkSpaceRepository

        # @rbs (workspace_ids: Array[String]) -> Array[::Domain::Entity::WorkSpace::WorkSpaceEntity]
        def find_by_ids(workspace_ids:)
          infra_repository.find_by_ids(workspace_ids: workspace_ids)
        end

        # rubocop:disable all
        # @rbs (workspace_ids: Array[String], page: Integer, per_page: Integer, search_query: String?) -> Hash[Symbol, untyped]
        # rubocop:enable all
        def find_by_ids_with_pagination(workspace_ids:, page:, per_page:, search_query: nil)
          infra_repository.find_by_ids_with_pagination(workspace_ids: workspace_ids, page: page, per_page: per_page,
                                                       search_query: search_query)
        end

        # @rbs (slug: String) -> Domain::Entity::WorkSpace::WorkSpaceEntity?
        def find_by_slug(slug:)
          infra_repository.find_by_slug(slug: slug)
        end

        # @rbs (id: String) -> Domain::Entity::WorkSpace::WorkSpaceEntity?
        def get_by_id(id:)
          infra_repository.get_by_id(id: id)
        end

        # @rbs (workspace_entity: Domain::Entity::WorkSpace::WorkSpaceEntity) -> Domain::Entity::WorkSpace::WorkSpaceEntity
        def create(workspace_entity:)
          infra_repository.create(workspace_entity: workspace_entity)
        end

        # @rbs (workspace_entity: Domain::Entity::WorkSpace::WorkSpaceEntity) -> Domain::Entity::WorkSpace::WorkSpaceEntity
        def update(workspace_entity:)
          infra_repository.update(workspace_entity: workspace_entity)
        end

        # @rbs (id: String) -> String
        def delete_by_id(id:)
          infra_repository.delete_by_id(id: id)
        end
      end
    end
  end
end
