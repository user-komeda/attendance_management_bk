# frozen_string_literal: true

require 'spec_helper'

RSpec.describe Presentation::Controller::WorkSpace::WorkSpaceController do
  def mock_get_all
    @mock_get_all ||= instance_double(Application::UseCase::WorkSpace::GetAllWorkSpaceUseCase)
  end

  def mock_get_detail
    @mock_get_detail ||= instance_double(Application::UseCase::WorkSpace::GetDetailWorkSpaceUseCase)
  end

  def mock_create
    @mock_create ||= instance_double(Application::UseCase::WorkSpace::CreateWorkSpaceUseCase)
  end

  def mock_update
    @mock_update ||= instance_double(Application::UseCase::WorkSpace::UpdateWorkSpaceUseCase)
  end

  def mock_delete
    @mock_delete ||= instance_double(Application::UseCase::WorkSpace::DeleteWorkSpaceUseCase)
  end

  let(:controller) do
    described_class.new(
      get_all_work_space_use_case: mock_get_all,
      get_detail_work_space_use_case: mock_get_detail,
      create_work_space_use_case: mock_create,
      update_work_space_use_case: mock_update,
      delete_work_space_use_case: mock_delete
    )
  end
  let(:workspace_id) { SecureRandom.uuid }
  let(:user_id) { SecureRandom.uuid }

  describe '#index' do
    let(:dto) do
      instance_double(
        Application::Dto::WorkSpace::WorkSpaceWithStatusDto,
        status: 'active',
        work_spaces: instance_double(
          Application::Dto::WorkSpace::WorkSpaceDto,
          id: workspace_id, name: 'Test', slug: 'test'
        )
      )
    end

    before do
      allow(mock_get_all).to receive(:invoke).and_return({ data: [dto], total_count: 1 })
    end

    it 'returns an object with data and meta' do
      result = controller.index({})
      expect_index_response(result)
    end
  end

  def expect_index_response(result)
    aggregate_failures do
      expect(result).to be_a(Hash)
      expect(result[:data]).to be_an(Array)
      expect_meta(result[:meta])
      expect_first_workspace(result[:data].first)
    end
  end

  def expect_meta(meta)
    aggregate_failures do
      expect(meta).to be_a(Hash)
      expect(meta[:total_count]).to eq(1)
    end
  end

  def expect_first_workspace(first)
    aggregate_failures do
      expect(first[:status]).to eq('active')
      expect(first[:id]).to eq(workspace_id)
      expect(first[:name]).to eq('Test')
    end
  end

  describe '#show' do
    let(:dto) do
      ws_dto = instance_double(Application::Dto::WorkSpace::WorkSpaceDto,
                               id: workspace_id, name: 'Test', slug: 'test')
      ms_dto = instance_double(Application::Dto::WorkSpace::MemberShipsDto,
                               id: 'ms1', user_id: user_id, work_space_id: workspace_id,
                               role: 'owner', status: 'active')
      instance_double(
        Application::Dto::WorkSpace::WorkSpaceWithMemberShipsDto,
        work_spaces: ws_dto,
        member_ships: ms_dto,
        content_api_names: ['articles'],
        content_apis: [{ name: 'articles', api_type: 'list' }]
      )
    end

    before do
      allow(mock_get_detail).to receive(:invoke).and_return(dto)
    end

    it 'returns workspace with memberships' do
      result = controller.show(workspace_id)
      expect_show_response(result)
    end

    it 'raises ArgumentError with empty id' do
      expect { controller.show('') }.to raise_error(ArgumentError)
    end
  end

  def expect_show_response(result)
    aggregate_failures do
      expect_show_base_fields(result)
      expect_show_content_apis(result)
    end
  end

  def expect_show_base_fields(result)
    aggregate_failures do
      expect(result[:id]).to eq(workspace_id)
      expect(result[:work_spaces][:name]).to eq('Test')
      expect(result[:member_ships][:role]).to eq('owner')
    end
  end

  def expect_show_content_apis(result)
    expect(result[:content_apis]).to eq([{ name: 'articles', api_type: 'list' }])
  end

  describe '#create' do
    let(:params) { { name: 'New WorkSpace', slug: 'new-workspace' } }

    before do
      ws_dto = instance_double(Application::Dto::WorkSpace::WorkSpaceDto,
                               id: workspace_id, name: 'New WorkSpace', slug: 'new-workspace')
      ms_dto = instance_double(Application::Dto::WorkSpace::MemberShipsDto,
                               id: 'ms1', user_id: user_id, work_space_id: workspace_id,
                               role: 'owner', status: 'active')
      dto = instance_double(
        Application::Dto::WorkSpace::WorkSpaceWithMemberShipsDto,
        work_spaces: ws_dto,
        member_ships: ms_dto,
        content_api_names: [],
        content_apis: []
      )
      allow(mock_create).to receive(:invoke).and_return(dto)
    end

    it 'creates a workspace' do
      result = controller.create(params)
      aggregate_failures do
        expect(result[:id]).to eq(workspace_id)
        expect(result[:work_spaces][:name]).to eq('New WorkSpace')
      end
    end
  end

  describe '#update' do
    let(:params) { { name: 'Updated' } }

    before do
      dto = instance_double(Application::Dto::WorkSpace::WorkSpaceDto, id: workspace_id, name: 'Updated', slug: 'test')
      allow(mock_update).to receive(:invoke).and_return(dto)
    end

    it 'updates a workspace' do
      result = controller.update(params, workspace_id)
      aggregate_failures do
        expect(result[:id]).to eq(workspace_id)
        expect(result[:name]).to eq('Updated')
      end
    end
  end

  describe '#destroy' do
    before do
      allow(mock_delete).to receive(:invoke)
    end

    it 'deletes a workspace' do
      controller.destroy(workspace_id)
      expect(mock_delete).to have_received(:invoke).with(arg: workspace_id)
    end

    it 'raises ArgumentError with empty id' do
      expect { controller.destroy('') }.to raise_error(ArgumentError)
    end
  end
end
