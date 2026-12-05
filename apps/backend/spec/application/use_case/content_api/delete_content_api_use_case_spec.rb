# frozen_string_literal: true

require 'spec_helper'

RSpec.describe Application::UseCase::ContentApi::DeleteContentApiUseCase do
  def content_api_id
    @content_api_id ||= SecureRandom.uuid
  end

  def work_space_id
    @work_space_id ||= SecureRandom.uuid
  end

  def work_space_slug
    'test-workspace'
  end

  def content_api_repo
    @content_api_repo ||= instance_double(Domain::Repository::ContentApi::ContentApiRepository)
  end

  def content_api_service
    @content_api_service ||= instance_double(Domain::Service::ContentApi::ContentApiService)
  end

  def transaction_manager
    @transaction_manager ||= instance_double(Infrastructure::Transaction::TransactionManager)
  end

  def use_case
    @use_case ||= described_class.new(
      content_api_repository: content_api_repo,
      content_api_service: content_api_service,
      transaction_manager: transaction_manager
    )
  end

  def content_api_entity
    work_space_id_vo = instance_double(Domain::ValueObject::IdentityId, value: work_space_id)
    instance_double(Domain::Entity::ContentApi::ContentApiEntity, work_space_id: work_space_id_vo)
  end

  def work_space_entity
    id_vo = instance_double(Domain::ValueObject::IdentityId, value: work_space_id)
    instance_double(Domain::Entity::WorkSpace::WorkSpaceEntity, id: id_vo)
  end

  before do
    allow(transaction_manager).to receive(:run).and_yield
  end

  describe '#invoke' do
    context 'when content_api is not found' do
      before do
        allow(content_api_repo).to receive(:find_by_id).and_return(nil)
      end

      it 'raises NotFoundException' do
        expect { use_case.invoke(arg: content_api_id, work_space_id: work_space_slug) }
          .to raise_error(Application::Exception::NotFoundException, 'content_api not found')
      end
    end

    context 'when workspace is not found' do
      before do
        allow(content_api_repo).to receive(:find_by_id).and_return(content_api_entity)
        allow(content_api_service).to receive(:find_work_space_by_slug).and_return(nil)
      end

      it 'raises NotFoundException' do
        expect { use_case.invoke(arg: content_api_id, work_space_id: work_space_slug) }
          .to raise_error(Application::Exception::NotFoundException, 'workspace not found')
      end
    end

    context 'when workspace does not match content_api' do
      def other_work_space_entity
        id_vo = instance_double(Domain::ValueObject::IdentityId, value: SecureRandom.uuid)
        instance_double(Domain::Entity::WorkSpace::WorkSpaceEntity, id: id_vo)
      end

      before do
        allow(content_api_repo).to receive(:find_by_id).and_return(content_api_entity)
        allow(content_api_service).to receive(:find_work_space_by_slug).and_return(other_work_space_entity)
      end

      it 'raises NotFoundException' do
        expect { use_case.invoke(arg: content_api_id, work_space_id: work_space_slug) }
          .to raise_error(Application::Exception::NotFoundException, 'content_api not found')
      end
    end

    context 'when delete is valid' do
      before do
        allow(content_api_repo).to receive(:find_by_id).and_return(content_api_entity)
        allow(content_api_service).to receive(:find_work_space_by_slug).and_return(work_space_entity)
        allow(content_api_repo).to receive(:delete_by_id)
      end

      it 'deletes the content_api' do
        use_case.invoke(arg: content_api_id, work_space_id: work_space_slug)
        expect(content_api_repo).to have_received(:delete_by_id).with(id: content_api_id)
      end
    end
  end
end
