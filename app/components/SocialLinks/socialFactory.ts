import { LinkedinStrategy } from './strategies/LinkedinStrategy';
import { GithubStrategy } from './strategies/GithubStrategy';
import { SocialStrategy } from './strategies/SocialStrategy';

export type SocialType = 'linkedin' | 'github';

export const SocialFactory = {
    create: (type: SocialType, url: string): SocialStrategy => {
        switch (type) {
        case 'linkedin':
            return new LinkedinStrategy(url);
        case 'github':
            return new GithubStrategy(url);
        default:
            throw new Error(`Unknown social type: ${type}`);
        }
    },
};
