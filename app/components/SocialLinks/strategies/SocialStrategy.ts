import { ReactNode } from "react";

export interface SocialStrategy {
    icon: ReactNode;
    getLink(): string; 
}
