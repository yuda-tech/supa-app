import WelcomePageView from "./page.view";
import { checkUser } from "./actions";

const WelcomePage = async () => {
  const { user, error } = await checkUser();

  return <WelcomePageView user={user} />;
};

export default WelcomePage;
