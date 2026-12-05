# frozen_string_literal: true

require 'spec_helper'

RSpec.describe Domain::Repository::User::UserRepository do
  let(:fake) { instance_spy(infra_repo_interface) }
  let(:repo) { described_class.new(infra_repository: fake) }
  let(:infra_repo_interface) do
    Class.new do
      def get_all; end

      def get_by_id(_id); end

      def create(_obj); end

      def update(_obj); end

      def delete(_obj); end

      def find_by_email(_email); end

      def create_with_auth_user(_attrs); end
    end
  end

  it 'delegates get_all' do
    allow(fake).to receive(:get_all).and_return([:ok])

    result = repo.get_all
    expect(result).to eq([:ok])
  end

  it 'delegates get_by_id' do
    allow(fake).to receive(:get_by_id).and_return(:user)

    result = repo.get_by_id(id: 123)
    expect(result).to eq(:user)
  end

  it 'delegates create' do
    obj = Object.new
    allow(fake).to receive(:create).and_return(:created)

    result = repo.create(obj)
    expect(result).to eq(:created)
  end

  it 'delegates update' do
    obj = Object.new
    allow(fake).to receive(:update).and_return(:updated)

    result = repo.update(user_entity: obj)
    expect(result).to eq(:updated)
  end

  it 'delegates delete' do
    obj = Object.new
    allow(fake).to receive(:delete).and_return(:deleted)

    result = repo.delete(obj)
    expect(result).to eq(:deleted)
  end

  it 'delegates find_by_email' do
    allow(fake).to receive(:find_by_email).and_return(:found)

    result = repo.find_by_email('a@example.com')
    expect(result).to eq(:found)
  end

  it 'delegates create_with_auth_user' do
    attrs = { user: :user, auth_user: :auth }
    allow(fake).to receive(:create_with_auth_user).and_return(:created_all)

    result = repo.create_with_auth_user(user_with_auth_user: attrs)
    expect(result).to eq(:created_all)
  end
end
