# frozen_string_literal: true

require 'spec_helper'

RSpec.describe Application::UseCase::User::GetAllUserUseCase do
  let(:fake_repo) { instance_double(Domain::Repository::User::UserRepository) }
  let(:use_case) { described_class.new(user_repository: fake_repo) }

  def build_user(id:, first_name:, last_name:, email:)
    Domain::Entity::User::UserEntity.build_with_id(
      id: id,
      first_name: first_name,
      last_name: last_name,
      email: email,
      session_version: 1
    )
  end

  it 'returns empty array when no users' do
    allow(fake_repo).to receive(:get_all).and_return([])

    result = use_case.invoke
    expect(result).to eq([])
  end

  context 'when users exist' do
    subject(:result) { use_case.invoke }

    let(:taro) { build_user(id: '1', first_name: 'Taro', last_name: 'Yamada', email: 'taro@example.com') }
    let(:hanako) { build_user(id: '2', first_name: 'Hanako', last_name: 'Suzuki', email: 'hanako@example.com') }

    before do
      allow(fake_repo).to receive(:get_all).and_return([taro, hanako])
    end

    it 'returns user dto list' do
      expect(result).to contain_exactly(
        have_attributes(id: '1', first_name: 'Taro', last_name: 'Yamada', email: 'taro@example.com'),
        have_attributes(id: '2', first_name: 'Hanako', last_name: 'Suzuki',
                        email: 'hanako@example.com')
      )
    end
  end
end
