import { ScraperSchedulerService } from '../scraper-scheduler.service';

describe('ScraperSchedulerService', () => {
  it('removes daily schedulers of sources that no longer exist and keeps the rest', async () => {
    const queue = {
      getJobSchedulers: jest
        .fn()
        .mockResolvedValue([{ key: 'daily-pncp-pr' }, { key: 'daily-cultura-pr' }, { key: 'other' }]),
      removeJobScheduler: jest.fn(),
      upsertJobScheduler: jest.fn(),
    };

    await new ScraperSchedulerService(queue as never).onModuleInit();

    expect(queue.removeJobScheduler.mock.calls).toEqual([['daily-pncp-pr']]);
    expect(queue.upsertJobScheduler).toHaveBeenCalledTimes(2);
  });
});
