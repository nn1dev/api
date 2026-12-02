import { render } from "react-email";
import Button from "../components/Button";
import Heading from "../components/Heading";
import Hr from "../components/Hr";
import Link from "../components/Link";
import Text from "../components/Text";
import Layout from "../components/Layout";
import Socials from "../components/Socials";

interface EmailProps {
  unsubscribeUrl: string;
}

export const Email = ({ unsubscribeUrl }: EmailProps) => (
  <Layout>
    <Heading>
      #15: "Why the Best Engineers Don't Always Get Promoted" by Ainsley Clark and "Image
      compression for the web" by Jake Archibald
    </Heading>
    <Text>
      We are starting 2027 with a big bang! Ainsley Clark from JetBrains, a familiar face in the Go
      community, explains why great engineers get stuck and how to get noticed. Then Jake Archibald,
      an internationally known speaker who helps shape web standards, explains which image formats
      to use on the web.
    </Text>
    <Text>
      🗓️ Thursday, 28/01/2027, 18:00–20:00
      <br />📍 Vulcan Works, Northampton, NN1 1EW
      <br />💰 Free (registration required)
    </Text>
    <Button href="https://nn1.dev/events/15/">Register now</Button>
    <Hr />
    <Text>Questions? Reach out on social media or reply to this email!</Text>
    <Text>
      NN1 Dev Club Crew,
      <br />
      Pawel & Darren
    </Text>
    <Socials />
    <Hr />
    <Text>
      Are you no longer interested? You can <Link href={unsubscribeUrl}>unsubscribe</Link> anytime.
    </Text>
  </Layout>
);

Email.PreviewProps = {
  unsubscribeUrl: "https://nn1.dev",
} as EmailProps;

const renderEmailNewsletter_2026_12_02 = async (props: EmailProps) => ({
  html: await render(<Email {...props} />),
  text: await render(<Email {...props} />, { plainText: true }),
});

export default Email;
export { renderEmailNewsletter_2026_12_02 };
