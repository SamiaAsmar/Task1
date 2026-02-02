import { Linkedin } from 'lucide-react';
import { SocialStrategy } from './SocialStrategy';


export class LinkedinStrategy implements SocialStrategy {
    icon = <Linkedin size={22} />;
    private url: string;

    constructor(url: string) {
        this.url = url;
    }

    getLink(): string {
        return this.url;
    }
}
