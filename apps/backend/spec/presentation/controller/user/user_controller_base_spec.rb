# frozen_string_literal: true

require_relative '../../../spec_helper'

RSpec.describe Presentation::Controller::User::UserControllerBase do
  let(:controller) { described_class.new }
  let(:create_user_request_klass) { Presentation::Request::User::CreateUserRequest }
  let(:update_user_request_klass) { Presentation::Request::User::UpdateUserRequest }

  def valid_create_params
    { first_name: 'Taro', last_name: 'Yamada', email: 'taro.yamada@example.com' }
  end

  def valid_update_params
    { id: '00000000-0000-0000-0000-000000000001', first_name: 'Jiro', last_name: 'Suzuki',
      email: 'jiro.suzuki@example.com' }
  end

  describe '#build_request' do
    context 'with valid CreateUserRequest class' do
      subject(:req) { controller.send(:build_request, valid_create_params, create_user_request_klass) }

      it 'returns CreateUserRequest instance' do
        expect(req).to be_a(create_user_request_klass)
      end

      it 'sets first_name' do
        expect(req.first_name).to eq('Taro')
      end

      it 'sets last_name' do
        expect(req.last_name).to eq('Yamada')
      end

      it 'sets email' do
        expect(req.email).to eq('taro.yamada@example.com')
      end
    end

    context 'with invalid class (not a UserBaseRequest subclass)' do
      it 'raises ArgumentError' do
        dummy_class = Class.new

        expect do
          controller.send(:build_request, {}, dummy_class)
        end.to raise_error(ArgumentError, /is not a valid/)
      end
    end

    context 'with invalid params' do
      it 'raises BadRequestException for empty params' do
        expect do
          controller.send(:build_request, {}, create_user_request_klass)
        end.to raise_error(Presentation::Exception::BadRequestException)
      end
    end
  end

  describe 'constants' do
    it 'has USER_USE_CASE frozen' do
      expect(described_class::USER_USE_CASE).to be_frozen
    end

    it 'has USER_USE_CASE equal to constant value' do
      expect(described_class::USER_USE_CASE).to eq(Constant::ContainerKey::ApplicationKey::USER_USE_CASE)
    end

    it 'has RESPONSE frozen' do
      expect(described_class::RESPONSE).to be_frozen
    end

    it 'has RESPONSE set to UserResponse' do
      expect(described_class::RESPONSE).to eq(Presentation::Response::User::UserResponse)
    end

    it 'has BASE_REQUEST frozen' do
      expect(described_class::BASE_REQUEST).to be_frozen
    end

    it 'has BASE_REQUEST set to UserBaseRequest' do
      expect(described_class::BASE_REQUEST).to eq(Presentation::Request::User::UserBaseRequest)
    end

    it 'has CREATE_REQUEST frozen' do
      expect(described_class::CREATE_REQUEST).to be_frozen
    end

    it 'has CREATE_REQUEST set to CreateUserRequest' do
      expect(described_class::CREATE_REQUEST).to eq(Presentation::Request::User::CreateUserRequest)
    end

    it 'has UPDATE_REQUEST frozen' do
      expect(described_class::UPDATE_REQUEST).to be_frozen
    end

    it 'has UPDATE_REQUEST set to UpdateUserRequest' do
      expect(described_class::UPDATE_REQUEST).to eq(Presentation::Request::User::UpdateUserRequest)
    end
  end
end
