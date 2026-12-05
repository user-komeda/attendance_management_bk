# frozen_string_literal: true

# rbs_inline: enabled

module Domain
  module Repository
    module User
      class UserRepository < UserRepositoryBase
        include AutoInject[
                  infra_repository: REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader infra_repository: Infrastructure::Repository::User::UserRepository

        # @rbs () -> Array[::Domain::Entity::User::UserEntity]
        def get_all
          infra_repository.get_all
        end

        # @rbs (id: String) -> ::Domain::Entity::User::UserEntity?
        def get_by_id(id:)
          infra_repository.get_by_id(id: id)
        end

        # @rbs (::Domain::Entity::User::UserEntity object) -> ::Domain::Entity::User::UserEntity
        def create(object)
          infra_repository.create(user_entity: object)
        end

        # @rbs (user_entity: Domain::Entity::User::UserEntity) -> ::Domain::Entity::User::UserEntity
        def update(user_entity:)
          infra_repository.update(user_entity: user_entity)
        end

        # @rbs (untyped object) -> void
        def delete(object)
          infra_repository.delete(object)
        end

        # @rbs (String email) -> ::Domain::Entity::User::UserEntity?
        def find_by_email(email)
          infra_repository.find_by_email(email: email)
        end

        # rubocop:disable all
        # @rbs (user_with_auth_user: Hash[Symbol, untyped]) -> { user_entity: Domain::Entity::User::UserEntity, auth_user_entity: Domain::Entity::Auth::AuthUserEntity }
        # rubocop:enable all
        def create_with_auth_user(user_with_auth_user:)
          infra_repository.create_with_auth_user(user_with_auth_user: user_with_auth_user)
        end
      end
    end
  end
end
