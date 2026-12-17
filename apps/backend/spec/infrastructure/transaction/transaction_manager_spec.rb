# frozen_string_literal: true

require 'spec_helper'

RSpec.describe Infrastructure::Transaction::TransactionManager do
  let(:gateway) { instance_double(ROM::Gateway) }
  let(:db_config) { instance_double(ROM::Configuration, gateways: { default: gateway }) }
  let(:transaction_manager) { described_class.new(db: db_config) }

  describe '#run' do
    before do
      allow(gateway).to receive(:transaction).and_yield
    end

    it 'delegates block execution to ROM gateway transaction' do
      expect(transaction_manager.run { :success }).to eq(:success)
    end
  end
end
