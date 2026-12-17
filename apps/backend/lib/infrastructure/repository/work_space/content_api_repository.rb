# frozen_string_literal: true

# rbs_inline: enabled

module Infrastructure
  module Repository
    module WorkSpace
      class ContentApiRepository < ContentApiBaseRepository
        include AutoInject[
                  rom_repository: ROM_REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader rom_repository: Infrastructure::Repository::Rom::WorkSpace::ContentApiRomRepository

        # @rbs (work_space_id: String) -> Array[::Domain::Entity::WorkSpace::ContentApiEntity]
        def get_by_work_space_id(work_space_id:)
          rom_repository.get_by_work_space_id(work_space_id: work_space_id)
        end
      end
    end
  end
end
