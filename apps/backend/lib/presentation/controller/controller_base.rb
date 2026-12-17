# frozen_string_literal: true

# rbs_inline: enabled

module Presentation
  module Controller
    class ControllerBase
      protected

      # Some frameworks provide `params`; declare its type for Steep
      # @rbs def params: () -> Hash[Symbol, untyped]

      # @rbs (untyped request_payload, untyped request_class) -> untyped
      def build_request(request_payload, request_class)
        base = self.class.const_get(:BASE_REQUEST)
        raise ArgumentError, "#{request_class} is not a valid #{base} request class" unless request_class <= base

        request_class.build(params: request_payload)
      end
    end
  end
end
