# frozen_string_literal: true

# rbs_inline: enabled

module Domain
  module Repository
    module WorkSpace
      class ContentApiRepository < ContentApiRepositoryBase
        include AutoInject[
                  infra_repository: REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader infra_repository: Infrastructure::Repository::WorkSpace::ContentApiRepository

        # @rbs (work_space_id: String) -> Array[::Domain::Entity::WorkSpace::ContentApiEntity]
        def get_by_work_space_id(work_space_id:)
          infra_repository.get_by_work_space_id(work_space_id: work_space_id)
        end
      end
    end
  end
end
