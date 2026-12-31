import { Page, ServiceList } from "../ui";
export const metadata = { title: "Services | ZAPP DIGITAL", description: "Websites, SEO, marketing, design and AI services from ZAPP Digital." };
export default function S() { return <Page title="Services" intro="Choose a service to see what it includes."><ServiceList /></Page>; }
