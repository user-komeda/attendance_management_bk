# frozen_string_literal: true

# rbs_inline: enabled

module Domain
  module Repository
    module Auth
      class AuthRepository < AuthRepositoryBase
        include AutoInject[
                  infra_repository: REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader infra_repository: Infrastructure::Repository::Auth::AuthRepository

        # @rbs (email: String) -> ::Domain::Entity::Auth::AuthUserEntity?
        def find_by_email(email:)
          infra_repository.find_by_email(email: email)
        end
      end
    end
  end
end
