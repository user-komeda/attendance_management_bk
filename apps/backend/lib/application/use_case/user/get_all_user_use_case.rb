# frozen_string_literal: true

# rbs_inline: enabled

module Application
  module UseCase
    module User
      class GetAllUserUseCase < UserBaseUseCase
        include AutoInject[
                  user_repository: KEY
                ]

        # @rbs!
        #   attr_reader user_repository: Domain::Repository::User::UserRepository

        # @rbs (?nil _arg) -> Array[::Application::Dto::User::UserDto]
        def invoke(_arg = nil)
          user_list = user_repository.get_all
          USER_DTO.build_from_array(user_list: user_list)
        end
      end
    end
  end
end
