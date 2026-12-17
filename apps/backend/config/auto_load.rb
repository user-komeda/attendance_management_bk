# frozen_string_literal: true

require 'zeitwerk'
require_relative 'container'
require_relative 'import'
require 'dry/validation'

loader = Zeitwerk::Loader.new
loader.inflector.inflect(
  'api' => 'API'
)
loader.push_dir(Container.config.root.join('lib').realpath)
loader.push_dir(Container.config.root.join('helper').realpath)
loader.setup
