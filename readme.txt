=== nuhello ===
Contributors: nuhello
Tags: chatbot, live chat, ai chatbot, customer support, woocommerce
Requires at least: 6.6
Tested up to: 7.1
Requires PHP: 8.0
Stable tag: 8.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Put the nuhello AI chatbot on your site and follow chats, brand health and customer feedback from wp-admin.

== Description ==

nuhello answers your visitors with an AI chatbot. This plugin connects your WordPress site to your nuhello account so you can:

* pick which nuhello chatbot runs on this site and switch it on or off
* read and answer chats from the nuhello inbox inside wp-admin
* see brand health audits, voice of customer insights and your plan
* optionally let nuhello read your WooCommerce orders so the chatbot can answer order questions

A nuhello account is required.

== Installation ==

1. Upload the plugin through Plugins > Add New, or copy the `nuhello` folder into `wp-content/plugins/`.
2. Activate nuhello from the Plugins screen.
3. Open the nuhello menu in wp-admin and click Connect site.
4. Sign in to nuhello, pick a chatbot, and switch the widget on.

== External services ==

This plugin connects to nuhello, the AI chatbot service run by nuhello. It does not work without that service. Nothing is sent until an admin clicks Connect site.

The plugin talks to these nuhello hosts:

* core-api.nuhello.com (the nuhello API). Called from your server and from the admin's browser on the nuhello screens in wp-admin.
* dashboard.nuhello.com (the nuhello sign-in and dashboard). The admin's browser is sent here to sign in when connecting, and when following "Open in nuhello" links. While the widget is switched on, visitors' browsers also load the chat window from this host.
* pulse-sdk.nuhello.com (the chat widget script and its data collection). Loaded by visitors' browsers on your public pages, only while the widget is switched on.
* DigitalOcean Spaces (*.digitaloceanspaces.com), where nuhello stores chatbot logo images. The admin's browser loads the logos of your chatbots from it on the nuhello screens in wp-admin. DigitalOcean terms: https://www.digitalocean.com/legal/terms-of-service-agreement and privacy policy: https://www.digitalocean.com/legal/privacy-policy

What is sent, and when:

* When you click Connect site, the admin's browser is sent to dashboard.nuhello.com with your site URL, the signed-in admin's email address and a one-time connection key. After sign-in, your server sends that email and key to core-api.nuhello.com to confirm the connection, and receives an access token and a refresh token that are stored in your WordPress database.
* When the access token expires, your server sends the stored refresh token to core-api.nuhello.com to get a new one.
* When you pick or switch a chatbot, the chatbot id and your site URL are sent to core-api.nuhello.com, and the public widget details for that chatbot are fetched and stored on your site.
* While you use the nuhello screens in wp-admin, the admin's browser calls core-api.nuhello.com with the stored token to load chats, reports, brand health and plan details, and to send the replies you write. Your server also sends your site URL to core-api.nuhello.com to load the WooCommerce connection status on those screens.
* When the widget is switched on, every public page loads the chat script from pulse-sdk.nuhello.com and the chat window from dashboard.nuhello.com, whether or not the visitor chats. On each page load the script sends the page URL, page title, referrer, screen size, browser language and any UTM campaign values to pulse-sdk.nuhello.com, and stores a random visitor id and session details in the visitor's browser (localStorage). The chat window sets a visitor id cookie on dashboard.nuhello.com.
* Depending on the features turned on for the chatbot in your nuhello dashboard, the script also records page interactions for heatmaps and session replays (clicks, scrolling and the page content the visitor sees, with form inputs masked) and sends them to pulse-sdk.nuhello.com.
* Visitors who chat send their messages and the page they are on to nuhello, and receive the chatbot's answers.
* You are responsible for telling your visitors about this data collection and, where the law requires it, getting their consent (for example through your cookie or consent banner) before switching the widget on.
* When you connect your WooCommerce store, a WooCommerce REST API key with read permission is created on your site and sent to core-api.nuhello.com together with your site URL. A read key can read all store data (orders, customers, products). nuhello uses it to read your orders, which include customer names, email addresses and shipping addresses, so the chatbot can answer order questions. Disconnecting the store or uninstalling the plugin deletes the key on your site and asks nuhello to forget it.
* When you disconnect the site or uninstall the plugin, your site URL is sent to core-api.nuhello.com so the connection is removed on both sides.

nuhello terms of service: https://nuhello.com/terms-and-conditions
nuhello privacy policy: https://nuhello.com/privacy-policy

== Source code ==

The compiled admin screen in `dist/` is built from the readable source shipped in this plugin: `src/`, `packages/`, `package.json`, `vite.config.ts`, `wordpress-react-globals.config.ts` and `tsconfig.json`. React is not bundled: the admin screen uses the copy of React that ships with WordPress.

To build it yourself:

1. Install Node.js 20 or later and Yarn 1.22.
2. Create an empty folder with this `package.json`: `{ "private": true, "workspaces": ["apps/*", "packages/*"] }`
3. Copy this plugin folder to `apps/wp-plugin` inside it, and move the folders from the plugin's `packages/` to `packages/` next to `apps/`.
4. Run `yarn install`, then `yarn workspace @apps/wp-plugin build`.
5. The built files land in `apps/wp-plugin/dist/`.

== Frequently Asked Questions ==

= Does the chat widget slow down my pages? =

No. The chat script loads asynchronously in the footer, and your site never calls nuhello while rendering a public page.

= What happens when I uninstall the plugin? =

The WooCommerce key nuhello used is revoked and deleted, the connection is removed on nuhello's side, and every nuhello setting is removed from your database, on every site of a multisite network.

== Screenshots ==

1. Dashboard: messages, visitors, sentiment, open tickets and brand health on one screen.
2. Brand Health: an audit of SEO, AI readiness, performance, accessibility and security.
3. Voice of Customer: chats, reviews and tickets grouped into themes.
4. Inbox: chats, emails and tickets answered in one place.
5. Plan: usage and plan details inside WordPress.

== Changelog ==

= 8.0.0 =
* First release on WordPress.org.
