# frozen_string_literal: true

# rbs_inline: enabled

module Presentation
  module Controller
    module User
      class UserController < UserControllerBase
        include AutoInject[
                  get_all_user_use_case: Constant::ContainerKey::ApplicationKey::USER_USE_CASE[:get_all].key,
                  get_detail_user_use_case: Constant::ContainerKey::ApplicationKey::USER_USE_CASE[:get_detail].key,
                  update_user_use_case: Constant::ContainerKey::ApplicationKey::USER_USE_CASE[:update_user].key
                ]

        # @rbs!
        #   attr_reader get_all_user_use_case: Application::UseCase::User::GetAllUserUseCase
        #   attr_reader get_detail_user_use_case: Application::UseCase::User::GetDetailUserUseCase
        #   attr_reader update_user_use_case: Application::UseCase::User::UpdateUserUseCase

        # @rbs () -> Array[Hash[Symbol, String]]
        def index
          user_list = get_all_user_use_case.invoke
          RESPONSE.build_from_array(user_list)
        end

        # @rbs (String id) -> Hash[Symbol, String]
        def show(id)
          raise ArgumentError if ::UtilMethod.nil_or_empty?(id)

          user = get_detail_user_use_case.invoke(arg: id)
          RESPONSE.build(user)
        end

        # @rbs (Hash[Symbol, untyped] params, String id) -> Hash[Symbol, String]
        def update(params, id)
          params[:id] = id
          update_user_request = build_request(params, UPDATE_REQUEST)
          user = update_user_use_case.invoke(arg: update_user_request.convert_to_dto)
          RESPONSE.build(user)
        end

        # @rbs (String id) -> void
        def destroy(id)
          raise ArgumentError if ::UtilMethod.nil_or_empty?(id)
        end
      end
    end
  end
end
