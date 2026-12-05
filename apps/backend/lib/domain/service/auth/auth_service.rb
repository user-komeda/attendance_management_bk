# frozen_string_literal: true

# rbs_inline: enabled

module Domain
  module Service
    module Auth
      class AuthService < AuthBaseService
        include AutoInject[
                  auth_repository: REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader auth_repository: Domain::Repository::Auth::AuthRepository

        # @rbs (email: String) -> bool
        def exist?(email:)
          result = auth_repository.find_by_email(email: email)
          !result.nil?
        end

        # @rbs (auth_user: Domain::Entity::Auth::AuthUserEntity, password: String) -> bool
        def can_login?(auth_user:, password:)
          return false unless auth_user.active?

          auth_user.password_match?(password)
        end
      end
    end
  end
end
