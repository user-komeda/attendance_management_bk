# frozen_string_literal: true

# rbs_inline: enabled

module Infrastructure
  module Repository
    module Auth
      class AuthRepository < AuthBaseRepository
        include AutoInject[
                  rom_repository: ROM_REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader rom_repository: Infrastructure::Repository::Rom::Auth::AuthRomRepository

        # @rbs (email: String) -> ::Domain::Entity::Auth::AuthUserEntity?
        def find_by_email(email:)
          infra_entity = rom_repository.find_by_email(email: email)
          infra_entity&.to_domain
        end
      end
    end
  end
end
