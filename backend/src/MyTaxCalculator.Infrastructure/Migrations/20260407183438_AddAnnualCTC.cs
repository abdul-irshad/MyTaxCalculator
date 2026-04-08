using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MyTaxCalculator.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddAnnualCTC : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "AnnualCTC",
                table: "Users",
                type: "numeric(18,2)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AnnualCTC",
                table: "Users");
        }
    }
}
