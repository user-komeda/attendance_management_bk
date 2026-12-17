# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module Auth
      class SignupUseCase < AuthBaseUseCase
        include AutoInject[
                  auth_service: SERVICE_KEY,
                  user_repository: USER_REPOSITORY_KEY
                ]

        # @rbs!
        #   attr_reader auth_service: Domain::Service::Auth::AuthService
        #   attr_reader user_repository: Domain::Repository::User::UserRepository

        # @rbs (arg: ::Application::Dto::Auth::SignupInputDto) -> ::Application::Dto::Auth::AuthOutputDto
        def invoke(arg:)
          check_duplicate!(input_dto: arg)
          entities = build_entities(input_dto: arg)
          result = persist(user_entity: entities[:user_entity], auth_user_entity: entities[:auth_user_entity])
          build_output_dto(result: result)
        end

        private

        # @rbs (input_dto: ::Application::Dto::Auth::SignupInputDto) -> untyped
        def check_duplicate!(input_dto:)
          email = input_dto.email
          return unless auth_service.exist?(email: email)

          raise ::Application::Exception::DuplicatedException.new(message: 'User already exists')
        end

        # @rbs (input_dto: ::Application::Dto::Auth::SignupInputDto) -> untyped
        def check_duplicate(input_dto:)
          check_duplicate!(input_dto: input_dto)
        end

        # @rbs (input_dto: ::Application::Dto::Auth::SignupInputDto) -> Hash[Symbol, untyped]
        def build_entities(input_dto:)
          email = input_dto.email

          user_entity = ::Domain::Entity::User::UserEntity.build(
            first_name: input_dto.first_name,
            last_name: input_dto.last_name,
            email: email
          )

          auth_user_entity = ::Domain::Entity::Auth::AuthUserEntity.build(attrs: {
                                                                            password: input_dto.password,
                                                                            email: email
                                                                          })
          { user_entity: user_entity, auth_user_entity: auth_user_entity }
        end

        # rubocop:disable all
        # @rbs (user_entity: ::Domain::Entity::User::UserEntity, auth_user_entity: ::Domain::Entity::Auth::AuthUserEntity) -> {user_entity: ::Domain::Entity::User::UserEntity, auth_user_entity: ::Domain::Entity::Auth::AuthUserEntity}
        # rubocop:enable all
        def persist(user_entity:, auth_user_entity:)
          user_with_auth_user = ::Domain::Entity::User::UserEntity.build_with_auth_user(
            user: user_entity,
            auth_user: auth_user_entity
          )
          user_repository.create_with_auth_user(user_with_auth_user: user_with_auth_user)
        end

        # @rbs (result: Hash[Symbol, untyped]) -> Application::Dto::Auth::AuthOutputDto
        def build_output_dto(result:)
          AUTH_OUTPUT_DTO.build(
            id: result[:user_entity].id.value,
            user_id: result[:auth_user_entity].user_id
          )
        end
      end
    end
  end
end
