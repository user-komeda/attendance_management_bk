# frozen_string_literal: true

# rbs_inline: enabled

module Constant
  module ContainerKey
    # @rbs Key = Struct.new(:key, keyword_init: true)
    Key = Struct.new(:key, keyword_init: true)

    module_function

    # @rbs (value: String) -> Key
    def key(value:)
      Key.new(key: value)
    end

    module ApplicationKey
      # @rbs USER_USE_CASE: Hash[Symbol, Key]
      USER_USE_CASE = {
        get_all: ContainerKey.key(value: 'application.use_case.user.get_all_user_use_case'),
        get_detail: ContainerKey.key(value: 'application.use_case.user.get_detail_user_use_case'),
        create_user: ContainerKey.key(value: 'application.use_case.user.create_user_use_case'),
        update_user: ContainerKey.key(value: 'application.use_case.user.update_user_use_case')
      }.freeze

      # @rbs AUTH_USE_CASE: Hash[Symbol, Key]
      AUTH_USE_CASE = {
        signin: ContainerKey.key(value: 'application.use_case.auth.signin_use_case'),
        signup: ContainerKey.key(value: 'application.use_case.auth.signup_use_case'),
        verify_jwt: ContainerKey.key(value: 'application.use_case.auth.verify_jwt_use_case')
      }.freeze

      # @rbs WORK_SPACE_USE_CASE: Hash[Symbol, Key]
      WORK_SPACE_USE_CASE = {
        get_all: ContainerKey.key(value: 'application.use_case.work_space.get_all_work_space_use_case'),
        get_detail: ContainerKey.key(value: 'application.use_case.work_space.get_detail_work_space_use_case'),
        create_work_space: ContainerKey.key(value: 'application.use_case.work_space.create_work_space_use_case'),
        update_work_space: ContainerKey.key(value: 'application.use_case.work_space.update_work_space_use_case'),
        delete_work_space: ContainerKey.key(value: 'application.use_case.work_space.delete_work_space_use_case')
      }.freeze

      # @rbs CONTENT_API_USE_CASE: Hash[Symbol, Key]
      CONTENT_API_USE_CASE = {
        get_detail: ContainerKey.key(value: 'application.use_case.content_api.get_detail_content_api_use_case'),
        create_content_api: ContainerKey.key(value: 'application.use_case.content_api.create_content_api_use_case'),
        update_content_api: ContainerKey.key(value: 'application.use_case.content_api.update_content_api_use_case'),
        delete_content_api: ContainerKey.key(value: 'application.use_case.content_api.delete_content_api_use_case')
      }.freeze
    end

    # ドメインサービス層のキー
    module ServiceKey
      # @rbs USER_SERVICE: Hash[Symbol, Key]
      USER_SERVICE = {
        user: ContainerKey.key(value: 'domain.service.user.user_service')
      }.freeze

      # @rbs AUTH_SERVICE: Hash[Symbol, Key]
      AUTH_SERVICE = {
        auth: ContainerKey.key(value: 'domain.service.auth.auth_service')
      }.freeze

      # @rbs WORK_SPACE_SERVICE: Hash[Symbol, Key]
      WORK_SPACE_SERVICE = {
        work_space: ContainerKey.key(value: 'domain.service.work_space.work_space_service'),
        member_ships: ContainerKey.key(value: 'domain.service.work_space.member_ships_service')
      }.freeze

      # @rbs CONTENT_API_SERVICE: Hash[Symbol, Key]
      CONTENT_API_SERVICE = {
        content_api: ContainerKey.key(value: 'domain.service.content_api.content_api_service')
      }.freeze
    end

    # ドメインリポジトリ（Interface）のキー
    module DomainRepositoryKey
      # @rbs USER_DOMAIN_REPOSITORY: Hash[Symbol, Key]
      USER_DOMAIN_REPOSITORY = {
        user: ContainerKey.key(value: 'domain.repository.user.user_repository')
      }.freeze

      # @rbs AUTH_DOMAIN_REPOSITORY: Hash[Symbol, Key]
      AUTH_DOMAIN_REPOSITORY = {
        auth: ContainerKey.key(value: 'domain.repository.auth.auth_repository')
      }.freeze

      # @rbs WORK_SPACE_DOMAIN_REPOSITORY: Hash[Symbol, Key]
      WORK_SPACE_DOMAIN_REPOSITORY = {
        work_space: ContainerKey.key(value: 'domain.repository.work_space.work_space_repository'),
        member_ships: ContainerKey.key(value: 'domain.repository.work_space.member_ships_repository'),
        content_api: ContainerKey.key(value: 'domain.repository.work_space.content_api_repository'),
        field: ContainerKey.key(value: 'domain.repository.work_space.field_repository')
      }.freeze

      # @rbs CONTENT_API_DOMAIN_REPOSITORY: Hash[Symbol, Key]
      CONTENT_API_DOMAIN_REPOSITORY = {
        content_api: ContainerKey.key(value: 'domain.repository.content_api.content_api_repository'),
        field: ContainerKey.key(value: 'domain.repository.content_api.field_repository')
      }.freeze
    end

    # インフラストラクチャ層（Repository実装）のキー
    module RepositoryKey
      # @rbs USER_REPOSITORY: Hash[Symbol, Key]
      USER_REPOSITORY = {
        user: ContainerKey.key(value: 'infrastructure.repository.user.user_repository')
      }.freeze

      # @rbs AUTH_REPOSITORY: Hash[Symbol, Key]
      AUTH_REPOSITORY = {
        auth: ContainerKey.key(value: 'infrastructure.repository.auth.auth_repository')
      }.freeze

      # @rbs WORK_SPACE_REPOSITORY: Hash[Symbol, Key]
      WORK_SPACE_REPOSITORY = {
        work_space: ContainerKey.key(value: 'infrastructure.repository.work_space.work_space_repository'),
        member_ships: ContainerKey.key(value: 'infrastructure.repository.work_space.member_ships_repository'),
        content_api: ContainerKey.key(value: 'infrastructure.repository.work_space.content_api_repository'),
        field: ContainerKey.key(value: 'infrastructure.repository.work_space.field_repository')
      }.freeze

      # @rbs CONTENT_API_REPOSITORY: Hash[Symbol, Key]
      CONTENT_API_REPOSITORY = {
        content_api: ContainerKey.key(value: 'infrastructure.repository.content_api.content_api_repository'),
        field: ContainerKey.key(value: 'infrastructure.repository.content_api.field_repository')
      }.freeze
    end

    # ROM (ROM-rb) リポジトリのキー
    module RomRepositoryKey
      # @rbs USER_ROM_REPOSITORY: Hash[Symbol, Key]
      USER_ROM_REPOSITORY = {
        user: ContainerKey.key(value: 'infrastructure.repository.rom.user.user_rom_repository')
      }.freeze

      # @rbs AUTH_ROM_REPOSITORY: Hash[Symbol, Key]
      AUTH_ROM_REPOSITORY = {
        auth: ContainerKey.key(value: 'infrastructure.repository.rom.auth.auth_rom_repository')
      }.freeze

      # @rbs WORK_SPACE_ROM_REPOSITORY: Hash[Symbol, Key]
      WORK_SPACE_ROM_REPOSITORY = {
        work_space: ContainerKey.key(value: 'infrastructure.repository.rom.work_space.work_space_rom_repository'),
        member_ships: ContainerKey.key(value: 'infrastructure.repository.rom.work_space.member_ships_rom_repository'),
        content_api: ContainerKey.key(value: 'infrastructure.repository.rom.work_space.content_api_rom_repository'),
        field: ContainerKey.key(value: 'infrastructure.repository.rom.work_space.field_rom_repository')
      }.freeze

      # @rbs CONTENT_API_ROM_REPOSITORY: Hash[Symbol, Key]
      CONTENT_API_ROM_REPOSITORY = {
        content_api: ContainerKey.key(value: 'infrastructure.repository.rom.content_api.content_api_rom_repository'),
        field: ContainerKey.key(value: 'infrastructure.repository.rom.content_api.field_rom_repository')
      }.freeze
    end

    # トランザクションマネージャーのキー
    module TransactionKey
      # @rbs TRANSACTION_MANAGER: Key
      TRANSACTION_MANAGER = ContainerKey.key(value: 'infrastructure.transaction.transaction_manager').freeze
    end
  end
end
