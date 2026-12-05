# frozen_string_literal: true

# rbs_inline: enabled

module Presentation
  module Controller
    module WorkSpace
      class WorkSpaceController < WorkSpaceControllerBase
        include AutoInject[
                  get_all_work_space_use_case: Constant::ContainerKey::ApplicationKey::WORK_SPACE_USE_CASE[:get_all].key,
                  get_detail_work_space_use_case: Constant::ContainerKey::ApplicationKey::WORK_SPACE_USE_CASE[:get_detail].key,
                  create_work_space_use_case: Constant::ContainerKey::ApplicationKey::WORK_SPACE_USE_CASE[:create_work_space].key,
                  update_work_space_use_case: Constant::ContainerKey::ApplicationKey::WORK_SPACE_USE_CASE[:update_work_space].key,
                  delete_work_space_use_case: Constant::ContainerKey::ApplicationKey::WORK_SPACE_USE_CASE[:delete_work_space].key
                ]

        # @rbs!
        #   attr_reader get_all_work_space_use_case: Application::UseCase::WorkSpace::GetAllWorkSpaceUseCase
        #   attr_reader get_detail_work_space_use_case: Application::UseCase::WorkSpace::GetDetailWorkSpaceUseCase
        #   attr_reader create_work_space_use_case: Application::UseCase::WorkSpace::CreateWorkSpaceUseCase
        #   attr_reader update_work_space_use_case: Application::UseCase::WorkSpace::UpdateWorkSpaceUseCase
        #   attr_reader delete_work_space_use_case: Application::UseCase::WorkSpace::DeleteWorkSpaceUseCase

        # @rbs (Hash[Symbol, untyped] params) -> Hash[Symbol, untyped]
        def index(params)
          work_space_params = WORK_SPACE_PARAMS.build(params)
          input_dto = work_space_params.convert_to_dto

          result = get_all_work_space_use_case.invoke(arg: input_dto)

          build_index_response(result, work_space_params)
        end

        def build_index_response(result, work_space_params)
          pagination = work_space_params.pagination
          data = result.fetch(:data)
          statuses = data.map(&:status)
          work_spaces = data.map(&:work_spaces)

          WORK_SPACE_WITH_STATUS_RESPONSE.build_from_array(
            status_list: statuses,
            work_spaces: work_spaces,
            pagination: { page: pagination.page, per_page: pagination.per_page },
            total_count: result[:total_count],
            search_query: work_space_params.search_query
          )
        end

        # @rbs (String id) -> Hash[Symbol, String]
        def show(id)
          raise ArgumentError if ::UtilMethod.nil_or_empty?(id)

          work_space_with_member_ships = get_detail_work_space_use_case.invoke(arg: id)
          build_work_space_with_member_ships_response(work_space_with_member_ships)
        end

        # @rbs (Hash[Symbol, untyped] params, String id) -> Hash[Symbol, String]
        def update(params, id)
          params[:id] = id
          update_work_space_request = build_request(params, UPDATE_REQUEST)
          work_space = update_work_space_use_case.invoke(arg: update_work_space_request.convert_to_dto)
          WORK_SPACE_RESPONSE.build(work_space: work_space)
        end

        # @rbs (String id) -> void
        def destroy(id)
          raise ArgumentError if ::UtilMethod.nil_or_empty?(id)

          delete_work_space_use_case.invoke(arg: id)
        end

        # @rbs (Hash[Symbol, untyped] params) -> Hash[Symbol, String]
        def create(params)
          create_work_space_request = build_request(params, CREATE_REQUEST)
          result = create_work_space_use_case.invoke(arg: create_work_space_request.convert_to_dto)
          build_work_space_with_member_ships_response(result)
        end

        private

        # @rbs (untyped result) -> Hash[Symbol, String]
        def build_work_space_with_member_ships_response(result)
          work_spaces = result.work_spaces

          WORK_SPACE_WITH_MEMBER_SHIPS_RESPONSE.build(
            id: work_spaces.id,
            member_ships: result.member_ships,
            work_spaces: work_spaces,
            content_api_names: result.content_api_names,
            content_apis: result.content_apis
          )
        end
      end
    end
  end
end
