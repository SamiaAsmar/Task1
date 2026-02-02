import { Github } from 'lucide-react';
import { SocialStrategy } from './SocialStrategy';

export class GithubStrategy implements SocialStrategy {
    icon = <Github size={22} />;
    private url: string;

    constructor(url: string) {
        this.url = url;
    }

    getLink(): string {
        return this.url;
    }
}
