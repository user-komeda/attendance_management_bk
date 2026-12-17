# frozen_string_literal: true

# rbs_inline: enabled

module Domain
  module Service
    module WorkSpace
      class WorkSpaceService < WorkSpaceBaseService
        include AutoInject[
                  work_space_repository: REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader work_space_repository: Domain::Repository::WorkSpace::WorkSpaceRepository

        # @rbs (slug: String) -> bool
        def exists_by_slug?(slug:)
          work_space = work_space_repository.find_by_slug(slug: slug)
          !work_space.nil?
        end
      end
    end
  end
end
