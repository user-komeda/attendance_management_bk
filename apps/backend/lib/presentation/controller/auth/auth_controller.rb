# frozen_string_literal: true

# rbs_inline: enabled

module Presentation
  module Controller
    module Auth
      class AuthController < AuthControllerBase
        include AutoInject[
                  signin_use_case: Constant::ContainerKey::ApplicationKey::AUTH_USE_CASE[:signin].key,
                  signup_use_case: Constant::ContainerKey::ApplicationKey::AUTH_USE_CASE[:signup].key
                ]

        # @rbs!
        #   attr_reader signin_use_case: Application::UseCase::Auth::SigninUseCase
        #   attr_reader signup_use_case: Application::UseCase::Auth::SignupUseCase

        # @rbs (Hash[Symbol, untyped] params) -> Hash[Symbol, String]
        def signup(params)
          signup_request = build_request(params, SIGNUP_REQUEST)
          response = signup_use_case.invoke(arg: signup_request.convert_to_dto)
          AUTH_RESPONSE.build(id: response.id, user_id: response.user_id)
        end

        # @rbs (Hash[Symbol, untyped] params) -> Hash[Symbol, String]
        def signin(params)
          signin_request = build_request(params, SIGNIN_REQUEST)
          response = signin_use_case.invoke(arg: signin_request.convert_to_dto)
          AUTH_RESPONSE.build(id: response.id, user_id: response.user_id)
        end
      end
    end
  end
end
