# frozen_string_literal: true

require 'spec_helper'

RSpec.describe Application::UseCase::User::GetDetailUserUseCase do
  let(:fake_repo) { instance_double(Domain::Repository::User::UserRepository) }
  let(:use_case) { described_class.new(user_repository: fake_repo) }

  def build_user(id: 1, first_name: 'Taro', last_name: 'Yamada', email: 'taro@example.com')
    Domain::Entity::User::UserEntity.build_with_id(
      id: id,
      first_name: first_name,
      last_name: last_name,
      email: email,
      session_version: 1
    )
  end

  context 'when user exists' do
    before do
      allow(fake_repo).to receive(:get_by_id).with(id: '10').and_return(build_user(id: '10'))
    end

    it 'returns user dto' do
      dto = use_case.invoke(arg: '10')
      expect(dto).to have_attributes(id: '10', first_name: 'Taro', last_name: 'Yamada', email: 'taro@example.com')
    end
  end

  context 'when user missing' do
    before do
      allow(fake_repo).to receive(:get_by_id).with(id: '999').and_return(nil)
    end

    it 'raises not found' do
      expect { use_case.invoke(arg: '999') }.to raise_error(Application::Exception::NotFoundException)
    end
  end
end
