# frozen_string_literal: true

require 'spec_helper'

RSpec.describe Application::UseCase::WorkSpace::CreateWorkSpaceUseCase do
  let(:use_case) do
    described_class.new(
      work_space_repository: work_space_repo,
      member_ships_repository: membership_repo,
      work_space_service: work_space_service,
      transaction_manager: transaction_manager
    )
  end

  let(:work_space_repo) { instance_double(Domain::Repository::WorkSpace::WorkSpaceRepository) }
  let(:membership_repo) { instance_double(Domain::Repository::WorkSpace::MemberShipsRepository) }
  let(:work_space_service) { instance_double(Domain::Service::WorkSpace::WorkSpaceService) }
  let(:transaction_manager) { instance_double(Infrastructure::Transaction::TransactionManager) }

  before do
    allow(ContextHelper).to receive(:get_context).and_return({ user_id: SecureRandom.uuid })
    allow(transaction_manager).to receive(:run).and_yield
  end

  private

  def input_dto
    Application::Dto::WorkSpace::CreateWorkSpaceInputDto.new(
      params: { name: 'Test WorkSpace', slug: 'test-workspace' }
    )
  end

  describe '#invoke' do
    context 'when workspace does not exist' do
      before do
        workspace_id = SecureRandom.uuid
        membership_id = SecureRandom.uuid
        workspace_entity = Domain::Entity::WorkSpace::WorkSpaceEntity.build_with_id(
          id: workspace_id, name: 'Test WorkSpace', slug: 'test-workspace'
        )
        membership_entity = Domain::Entity::WorkSpace::MemberShipsEntity.build_with_id(
          id: membership_id, user_id: SecureRandom.uuid, work_space_id: workspace_id, role: 'owner', status: 'active'
        )
        allow(work_space_service).to receive(:exists_by_slug?).and_return(false)
        allow(work_space_repo).to receive(:create).and_return(workspace_entity)
        allow(membership_repo).to receive(:create).and_return(membership_entity)
      end

      it 'returns WorkSpaceWithMemberShipsDto' do
        result = use_case.invoke(arg: input_dto)
        aggregate_failures do
          expect(result.work_spaces.name).to eq('Test WorkSpace')
          expect(result.content_api_names).to eq([])
        end
      end
    end

    context 'when workspace already exists' do
      before do
        allow(work_space_service).to receive(:exists_by_slug?).with(slug: 'test-workspace').and_return(true)
      end

      it 'raises DuplicatedException' do
        expect { use_case.invoke(arg: input_dto) }
          .to raise_error(Application::Exception::DuplicatedException, 'workspace already exists')
      end
    end
  end
end
