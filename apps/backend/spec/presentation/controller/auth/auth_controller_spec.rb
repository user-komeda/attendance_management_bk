# frozen_string_literal: true

require_relative '../../../spec_helper'

RSpec.describe Presentation::Controller::Auth::AuthController do
  def signup_use_case
    @signup_use_case ||= instance_double(Application::UseCase::Auth::SignupUseCase)
  end

  def signin_use_case
    @signin_use_case ||= instance_double(Application::UseCase::Auth::SigninUseCase)
  end

  let(:controller) do
    described_class.new(
      signup_use_case: signup_use_case,
      signin_use_case: signin_use_case
    )
  end

  def valid_params
    {
      first_name: 'Taro',
      last_name: 'Yamada',
      email: 'taro@example.com',
      password: 'Password123!'
    }
  end

  describe '#signup' do
    let(:signup_request_double) do
      instance_double(Presentation::Request::Auth::SignupRequest, convert_to_dto: input_dto)
    end
    let(:input_dto) { instance_double(Application::Dto::Auth::SignupInputDto) }
    let(:use_case_result) { instance_double(Application::Dto::Auth::AuthOutputDto, id: 'auth-1', user_id: 'user-1') }

    before do
      allow(controller).to receive(:build_request)
        .with(valid_params, described_class::SIGNUP_REQUEST)
        .and_return(signup_request_double)

      allow(signup_use_case).to receive(:invoke)
        .with(arg: input_dto)
        .and_return(use_case_result)
    end

    it 'returns auth response hash with id and user_id' do
      result = controller.signup(valid_params)
      expect(result).to eq({ id: 'auth-1', user_id: 'user-1' })
    end

    it 'builds request with SIGNUP_REQUEST class' do
      controller.signup(valid_params)
      expect(controller).to have_received(:build_request)
        .with(valid_params, described_class::SIGNUP_REQUEST)
    end

    it 'invokes signup use case with dto converted from request' do
      controller.signup(valid_params)
      expect(signup_use_case).to have_received(:invoke).with(arg: input_dto)
    end
  end

  describe '#signin' do
    let(:signin_params) { { email: 'test@example.com', password: 'Password123!' } }
    let(:signin_input_dto) { instance_double(Application::Dto::Auth::SigninInputDto) }
    let(:signin_request_double) { instance_double(Presentation::Request::Auth::SigninRequest, convert_to_dto: signin_input_dto) }
    let(:use_case_result) { instance_double(Application::Dto::Auth::AuthOutputDto, id: 'auth-2', user_id: 'user-2') }

    before do
      allow(controller).to receive(:build_request)
        .with(signin_params, described_class::SIGNIN_REQUEST)
        .and_return(signin_request_double)

      allow(signin_use_case).to receive(:invoke)
        .with(arg: signin_input_dto)
        .and_return(use_case_result)
    end

    it 'returns auth response hash with id and user_id' do
      result = controller.signin(signin_params)
      expect(result).to eq({ id: 'auth-2', user_id: 'user-2' })
    end

    it 'invokes signin use case' do
      controller.signin(signin_params)
      expect(signin_use_case).to have_received(:invoke).with(arg: signin_input_dto)
    end
  end
end
