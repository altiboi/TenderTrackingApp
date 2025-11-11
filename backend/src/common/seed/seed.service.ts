import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { OrganizationService } from '../../organization/organization.service';
import { UsersService } from '../../users/users.service';
import { TendersService } from '../../tenders/tenders.service';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private readonly organizationService: OrganizationService,
    private readonly usersService: UsersService,
    private readonly tendersService: TendersService,
  ) {}

  async onModuleInit() {
    await this.seed();
  }

  private async seed() {
    try {
      // Check if data already exists
      const existingOrgs = await this.organizationService.findAll();
      if (existingOrgs.length > 0) {
        this.logger.log('Data already seeded. Skipping...');
        return;
      }

      this.logger.log('Seeding database...');

      // Create test organization
      const org = await this.organizationService.create({
        name: 'Acme Corporation',
        registrationNumber: 'REG-2025-001',
        contactEmail: 'contact@acme.com',
        contactPhone: '+1-555-0100',
        address: '123 Business Street, Tech City, TC 12345',
      });

      this.logger.log(`Created organization: ${org.name}`);

      // Create test users with different roles
      const adminUser = await this.usersService.create({
        email: 'admin@acme.com',
        password: 'admin123',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        organizationId: org.id,
      });

      const bidManagerUser = await this.usersService.create({
        email: 'manager@acme.com',
        password: 'manager123',
        firstName: 'Bid',
        lastName: 'Manager',
        role: 'bid-manager',
        organizationId: org.id,
      });

      await this.usersService.create({
        email: 'viewer@acme.com',
        password: 'viewer123',
        firstName: 'John',
        lastName: 'Viewer',
        role: 'viewer',
        organizationId: org.id,
      });

      this.logger.log('Created 3 test users (admin, bid-manager, viewer)');

      // Create sample tenders
      const tenders = [
        {
          title: 'Website Redesign Project',
          description:
            'Complete overhaul of company website with modern UI/UX design',
          referenceNumber: 'TEND-2025-001',
          status: 'draft' as const,
          organizationId: org.id,
          createdBy: bidManagerUser.id,
        },
        {
          title: 'Cloud Infrastructure Migration',
          description: 'Migrate on-premise infrastructure to AWS cloud',
          referenceNumber: 'TEND-2025-002',
          status: 'submitted' as const,
          organizationId: org.id,
          createdBy: bidManagerUser.id,
        },
        {
          title: 'Mobile App Development',
          description: 'Native iOS and Android mobile application development',
          referenceNumber: 'TEND-2025-003',
          status: 'under-review' as const,
          organizationId: org.id,
          createdBy: adminUser.id,
        },
        {
          title: 'Cybersecurity Audit',
          description:
            'Comprehensive security audit and penetration testing services',
          referenceNumber: 'TEND-2025-004',
          status: 'awarded' as const,
          organizationId: org.id,
          createdBy: bidManagerUser.id,
        },
        {
          title: 'Data Analytics Platform',
          description: 'Build custom data analytics and reporting platform',
          referenceNumber: 'TEND-2025-005',
          status: 'rejected' as const,
          organizationId: org.id,
          createdBy: adminUser.id,
        },
      ];

      for (const tender of tenders) {
        await this.tendersService.create(tender);
      }

      this.logger.log('Created 5 sample tenders');
      this.logger.log('✅ Database seeding completed successfully!');
      this.logger.log('');
      this.logger.log('=== Test Accounts ===');
      this.logger.log('Admin: admin@acme.com / admin123');
      this.logger.log('Bid Manager: manager@acme.com / manager123');
      this.logger.log('Viewer: viewer@acme.com / viewer123');
      this.logger.log('====================');
    } catch (error) {
      this.logger.error('Error seeding database', error);
    }
  }
}
