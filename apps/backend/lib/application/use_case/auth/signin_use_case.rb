# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module Auth
      class SigninUseCase < AuthBaseUseCase
        include AutoInject[
                  auth_repository: AUTH_REPOSITORY_KEY,
                  auth_service: SERVICE_KEY
                ]

        # @rbs!
        #   attr_reader auth_repository: Domain::Repository::Auth::AuthRepository
        #   attr_reader auth_service: Domain::Service::Auth::AuthService

        # @rbs (arg: ::Application::Dto::Auth::SigninInputDto) -> ::Application::Dto::Auth::AuthOutputDto
        def invoke(arg:)
          auth_user = auth_repository.find_by_email(email: arg.email)
          unless auth_user && auth_service.can_login?(auth_user: auth_user, password: arg.password)
            raise Application::Exception::AuthenticationFailedException.new(
              message: 'invalid email or password'
            )
          end
          AUTH_OUTPUT_DTO.build(
            id: auth_user.id&.value || '',
            user_id: auth_user.user_id
          )
        end
      end
    end
  end
end
