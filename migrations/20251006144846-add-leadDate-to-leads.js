'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Add 'leadDate' column to 'Leads' table
    await queryInterface.addColumn('leads', 'leadDate', {
      type: Sequelize.DATEONLY, // stores only date (YYYY-MM-DD)
      allowNull: true,          // optional, can be null
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
