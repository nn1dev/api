import { render } from "react-email";
import Layout from "../components/Layout";
import Text from "../components/Text";
import Button from "../components/Button";
import Link from "../components/Link";
import Heading from "../components/Heading";
import Hr from "../components/Hr";
import Socials from "../components/Socials";
import Schedule from "../components/Schedule";

interface EmailProps {
  ticketUrl: string;
}

export const Email = ({ ticketUrl }: EmailProps) => (
  <Layout>
    <Text>
      <strong>NN1 Dev Club #14</strong> is tomorrow and we are looking forward to seeing you. Just a
      quick reminder with all the details, a link to your ticket and a schedule.
    </Text>
    <Text>
      🗓️ Thursday, 26/11/2026, 18:00
      <br />📍{" "}
      <Link href="https://maps.app.goo.gl/q7RFeDME5cLZWPFA7">
        Vulcan Works, Northampton, NN1 1EW
      </Link>
      <br />
      🅿️{" "}
      <Link href="https://maps.app.goo.gl/fk3jpaPLSLGrHNmH6">St. John's Multi Storey Car Park</Link>
    </Text>

    <Button href={ticketUrl}>Open your ticket</Button>
    <Hr />
    <Heading>Schedule</Heading>
    <Schedule
      items={[
        {
          timeStart: "18:00",
          timeEnd: "18:30",
          title: "Meet and Greet",
        },
        {
          timeStart: "18:30",
          timeEnd: "19:10",
          title: '"Still Curious: Open Source and AI" by Lotte Pitcher',
          descriptoin:
            "Open source has always depended on curious people building what didn’t exist, sharing it openly, and helping it grow through community. But if AI increasingly nudges us toward reusing the same few projects, what happens to the other ones, the newer ideas, and the people doing the work behind them? This talk explores how AI is changing the way we choose our dependencies, how that's reshaping the wider ecosystem, and what it means for the communities (and the economics) keeping open source alive. My hope is you'll leave seeing why we humans matter more than ever in keeping software creative, sustainable, and capable of innovation.",
        },
        {
          timeStart: "19:10",
          timeEnd: "19:30",
          title: "Break",
        },
        {
          timeStart: "19:30",
          timeEnd: "20:10",
          title: '"Solving for Y: The XY Problem in Practice" by Mitchell Nortje and Paul Dolby',
          descriptoin:
            "A developer asks how to disable the browser's back button. If you just answer that question, you'll spend an afternoon down a rabbit hole, because browsers don't really let you. But the developer didn't actually want to break the back button. They wanted to stop users hitting back after submitting a form and accidentally submitting it twice. That's the XY problem: getting so attached to a proposed solution (Y) that the real problem (X) never gets said out loud, sometimes not even by the person asking. Paul and Mitch showcase some examples, talk through some of the other ways it turns up at work, and leave you with a few simple ways to catch it before it costs you a sprint, a client relationship, or an evening spent debugging the wrong thing.",
        },
        {
          timeStart: "20:10",
          timeEnd: "20:30",
          title: '"Don\'t lose your head" by Rehan Butt',
          descriptoin:
            "We all believed life with head is better than life without head, however CMS vendors have been encouraging and promoting Headless CMS for many years now. This talk walks through the honest trade-offs between headless and traditional monolithic CMS architecture, using Umbraco as the common reference point.",
        },
      ]}
    />

    <Hr />
    <Text>
      NN1 Dev Club Crew,
      <br />
      Pawel & Darren
    </Text>
    <Socials />
  </Layout>
);

Email.PreviewProps = {
  ticketUrl: "https://nn1.dev/events/14/123",
} as EmailProps;

const renderEmailEvent_14_2026_11_25 = async ({ ticketUrl }: EmailProps) => ({
  html: await render(<Email ticketUrl={ticketUrl} />),
  text: await render(<Email ticketUrl={ticketUrl} />, { plainText: true }),
});

export default Email;
export { renderEmailEvent_14_2026_11_25 };
