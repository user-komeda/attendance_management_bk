# frozen_string_literal: true

# rbs_inline: enabled

module Infrastructure
  module Transaction
    class TransactionManager
      include AutoInject[
                db: 'db.config'
              ]

      # @rbs!
      #   attr_reader db: untyped

      # @rbs [T] () { () -> T } -> T
      def run(&)
        db.gateways[:default].transaction(&)
      end
    end
  end
end
