# frozen_string_literal: true

require 'spec_helper'

RSpec.describe Domain::Service::Auth::AuthService do
  let(:repo_double) { instance_double(Infrastructure::Repository::Auth::AuthRepository) }
  let(:service) { described_class.new(auth_repository: repo_double) }

  describe '#exist?' do
    it 'returns true when repository finds a record' do
      allow(repo_double).to receive(:find_by_email).with(email: 'taro@example.com').and_return(:found)

      expect(service.exist?(email: 'taro@example.com')).to be true
    end

    it 'returns false when repository returns nil' do
      allow(repo_double).to receive(:find_by_email).with(email: 'nobody@example.com').and_return(nil)

      expect(service.exist?(email: 'nobody@example.com')).to be false
    end
  end

  describe '#can_login?' do
    let(:auth_user) { instance_double(Domain::Entity::Auth::AuthUserEntity) }
    let(:password) { 'Password123!' }

    it 'returns true if user is active and password matches' do
      allow(auth_user).to receive(:active?).and_return(true)
      allow(auth_user).to receive(:password_match?).with(password).and_return(true)

      expect(service.can_login?(auth_user: auth_user, password: password)).to be true
    end

    it 'returns false if user is not active' do
      allow(auth_user).to receive(:active?).and_return(false)

      expect(service.can_login?(auth_user: auth_user, password: password)).to be false
    end

    it 'returns false if password does not match' do
      allow(auth_user).to receive(:active?).and_return(true)
      allow(auth_user).to receive(:password_match?).with(password).and_return(false)

      expect(service.can_login?(auth_user: auth_user, password: password)).to be false
    end
  end
end
