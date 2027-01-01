var e=`<!--
title: Privacy policy — LocaFiles
description: What LocaFiles knows about you, what it never receives, how long data is kept and how to have it deleted.
heading: Privacy policy
lead: What LocaFiles knows about you, what it never receives, and how you stay in control.
updated: 29 December 2026
-->
<p class="updated">Last updated: {{updated}}</p>

<div class="callout">
  <p><strong>In short</strong></p>
  <ul>
    <li>Your files and their names never leave your devices and drives.</li>
    <li>LocaFiles works without an account: we then know nothing about you. If you create an account, we know your e-mail address, because it is used to sign you in.</li>
    <li>The app sends no statistics and no error reports. Only LocaFiles administrators send error reports.</li>
    <li><strong>Everything is in “Settings”: “See my data” and “Delete my account”, if you have an account.</strong></li>
    <li>No advertising, no selling of data, no trackers.</li>
  </ul>
</div>

<h2 id="controller">Who is responsible</h2>
<p>LocaFiles is a free app, published privately in Switzerland. Its publisher is the controller of your data within the meaning of the Swiss Federal Act on Data Protection (FADP).</p>
<p>For any question or request about your data, write to {{contactLink}}.</p>

<h2 id="never">What LocaFiles never receives</h2>
<p>LocaFiles runs on your device. Copies go straight from your device to your disks, without passing through a server. We therefore never receive:</p>
<ul>
  <li>your files, whatever they are;</li>
  <li>the names of your files, and the contents of your folders.</li>
</ul>
<p>The history of operations is saved on your device and stays there.</p>

<h2 id="access">What the app asks your device for</h2>
<ul>
  <li><strong>Your photos and videos (Android, iPhone and iPad).</strong> LocaFiles asks to read them when you choose “My photos and videos”, including where they were taken, so that the copy is complete. They are read on the device (on iPhone and iPad, those in iCloud are downloaded first) and copied to your storages. They are never sent to us.</li>
  <li><strong>Room for “Offline mode”.</strong> While this option is on (it is from the start in the installed app; on iPhone and iPad, it exists from iOS 26), LocaFiles keeps a copy of your recent files inside the app, within the limits you set. It does not leave your device and is erased when you sign out.</li>
  <li><strong>Your folders and disks.</strong> LocaFiles opens only the ones you point out, one by one.</li>
  <li><strong>Your local network.</strong> It is used to find your NAS and copy your files to it.</li>
  <li><strong>The camera and microphone (iPhone).</strong> Only if you take a photo or a video to add it to a storage.</li>
</ul>

<h2 id="without-account">Without an account</h2>
<p>LocaFiles opens without an account. Your settings then stay on your device: nothing about you is recorded online. The app only asks whether there is a new version; that request contains no name, no e-mail address and no list.</p>
<p>So that you can find your backups again on a new device, LocaFiles also saves their list on your external backup drives and NAS, in a small hidden file. Anyone with access to the drive can read this list, just as they can open your files. The password of your NAS can only be read there by your own device.</p>

<h2 id="settings-copy">With an account: the copy of your settings</h2>
<p>So that you can get your settings back after reinstalling or on another device, LocaFiles keeps online, with your account, the list of your storages and backups:</p>
<ul>
  <li>for each storage: the name you gave it, its location as displayed (for example “USB drive › Photos” or the name of a NAS), its kind (device, external drive, network);</li>
  <li>for each backup: its name, the folder to back up, the destination folder and its settings (automatic or not, verification and other options);</li>
  <li>your preferences: how often automatic backups run, how files are sorted and laid out, storages shown in “View”;</li>
  <li>the LocaFiles version, the kind of app, the system, the language and the date of the last update.</li>
</ul>
<p>This copy holds no file and no file name, and not the permission to access your folders: on a new device, you link each storage to its folder yourself. No other user can read it, and our administrators have no access to it from the app.</p>
<p><strong>Reinstalling on the same Android phone.</strong> So that you have nothing to set up again, the copy also holds a tag that recognises this phone, the location of the folders you chose and, for a network drive, its address, user name and password. This network drive access is encrypted a second time, with a key that belongs to this phone and never leaves it: neither we, nor the service that keeps the copy, nor your other devices can read it.</p>
<p>This copy is encrypted before it leaves your device, with a key derived from your account. That key protects the copy from anyone without access to your account; since it derives from the account identifier, it does not make the copy technically unreadable to us or to the service that manages accounts. We do not read it. If you prefer to keep nothing online, keep it on one of your own storages, as explained below.</p>
<p><strong>To keep everything at home:</strong> in the “Backups” tab, open “Settings”, “Choose where to keep them”, then “On one of my storages”. The online copy is then erased from our servers, and your settings are saved, in a readable file, on the storage of your choice: in this mode, everything — files and settings — is on your own storages. “On this device only” keeps no copy. If you use LocaFiles on several devices, make this choice on each of them: otherwise, another device puts a copy of its settings back online.</p>

<h2 id="account">Your account</h2>
<p>The account is optional. To have one, you create it with an e-mail address and a password, or you sign in with your Google account. What you set up without an account then joins the online copy described above.</p>
<ul>
  <li><strong>With an e-mail address:</strong> we record that address. Your password is handled by the sign-in service, which keeps only an encrypted fingerprint of it; we cannot read it.</li>
  <li><strong>With Google:</strong> Google gives us your e-mail address, your name and an account identifier. We do not receive your Google password and we access neither Google Photos nor Google Drive.</li>
</ul>
<p>Also recorded: a technical account identifier, the date the account was created and the date of the last sign-in. The sign-in service logs the IP address of sign-ins for a few weeks, to detect abuse.</p>
<p>This data is used only to identify you on your devices. It is kept until you delete your account.</p>

<h2 id="errors">Error reports</h2>
<p><strong>If you are not a LocaFiles administrator, no error report is kept or sent.</strong> For an administrator, when the app meets a defect in the program, it sends a technical report so that it can be fixed. The report contains:</p>
<ul>
  <li>the error message and its technical trace, which points to places in the program; any file names, folder paths and e-mail addresses found in it are replaced before sending;</li>
  <li>the LocaFiles version, the kind of app (browser, Windows, Android…), the device’s system, the language and the browser’s technical signature;</li>
  <li>the screen where the error happened and the last screens visited (“files”, “settings”… never a folder name), and the kind of operation in progress (“backup”, for example);</li>
  <li>the technical identifier of the account, the date, and how many times the error happened.</li>
</ul>
<p>A given problem is reported only once per day and per device, and a device sends no more than twelve reports a day. Reports are erased after 90 days. Only the publisher of LocaFiles and the administrators they have named can read them.</p>
<p>An administrator can turn them off in “Settings”, “Privacy”.</p>

<h2 id="statistics">Usage statistics</h2>
<p>LocaFiles no longer sends any statistics. Older versions sent some, along with error reports, until they were updated. When the new version is first opened, what remains of those sends for your account is erased from our servers.</p>

<h2 id="messages">Your messages</h2>
<p>When you write to us by e-mail, we receive your address and your message. Our mailbox is with Google (Gmail), and an automatic reply is sent to you. We keep your message while we handle it.</p>
<p>Older versions let you write through “Suggest an idea”. Those messages, with the technical identifier of the account and the e-mail address if you had ticked the box, are erased at the latest with your account.</p>

<h2 id="other">Other technical processing</h2>
<ul>
  <li><strong>Rate limiting.</strong> To stop an account from flooding the service, the time of the last error report sent (and, in older versions, of the last message and the last statistics) is noted with the account’s technical identifier. This note contains nothing else; once the account is deleted, it is no longer linked to anyone.</li>
  <li><strong>Updates.</strong> When it opens, then twice a day, the installed app checks whether a newer version exists: it reads a public number in our database<!-- site --> and, on a computer, in a small file on this site<!-- /site -->. It sends nothing about you; as with any Internet connection, the server sees the device’s IP address. If LocaFiles came from Google Play, the store answers instead: Google then receives the LocaFiles version and technical information about the device, under its own terms.</li>
  <li><strong>Test versions.</strong> If you take part in a test through Google Play or TestFlight (Apple), those services pass on to us the app’s crashes and the comments you leave there, under their own terms. If we invite you by e-mail, your address is given to them for the invitation.</li>
  <li><strong>Administrators.</strong> If the publisher names you an administrator of LocaFiles, your e-mail address appears in the list of administrators.</li>
</ul>

<!-- site -->
<h2 id="site">The LocaFiles site</h2>
<p>This site sets no cookies, does not measure your visit and loads nothing from any other site. Like any web server, our host’s server keeps a technical log of visits (IP address, date, page requested, browser), used to keep the site running and secure.</p>
<!-- /site -->

<h2 id="processors">Who processes this data, and where</h2>
<div class="table-scroll">
  <table>
    <thead>
      <tr>
        <th scope="col">Provider</th>
        <th scope="col">Role</th>
        <th scope="col">Location</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Google (Firebase service)</th>
        <td>Account sign-in; database of settings copies, administrators’ error reports and new version announcements</td>
        <td>Database: {{regionBase}}. The sign-in service may process data in other countries, including the United States.</td>
      </tr>
<!-- site -->
      <tr>
        <th scope="row">{{hebergeur}}</th>
        <td>Hosting of the site and of the web app</td>
        <td>{{paysHebergeur}}</td>
      </tr>
<!-- /site -->
    </tbody>
  </table>
</div>
<p>These providers act on our behalf and are bound by contract to protect the data. We sell no data, pass none to any advertiser, and disclose it to third parties only if the law requires us to.</p>

<h2 id="retention">How long</h2>
<div class="table-scroll">
  <table>
    <thead>
      <tr>
        <th scope="col">Data</th>
        <th scope="col">Kept</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Account (e-mail address, identifier)</th>
        <td>Until the account is deleted</td>
      </tr>
      <tr>
        <th scope="row">Administrators’ error reports</th>
        <td>90 days, or until the account is deleted if that comes first</td>
      </tr>
      <tr>
        <th scope="row">Copy of your settings</th>
        <td>Until it is turned off or the account is deleted</td>
      </tr>
      <tr>
        <th scope="row">Statistics from older versions</th>
        <td>Until the new version is first opened, or the account is deleted</td>
      </tr>
      <tr>
        <th scope="row">Messages</th>
        <td>While they are being handled, at the latest until the account is deleted</td>
      </tr>
<!-- site -->
      <tr>
        <th scope="row">Technical log of the site</th>
        <td>A limited period, set by the host</td>
      </tr>
<!-- /site -->
    </tbody>
  </table>
</div>

<h2 id="rights">Your choices and your rights</h2>
<ul>
  <li><strong>Everything is in “Settings”: “See my data” and “Delete my account”.</strong> You do not need to write to us.</li>
  <li><strong>See your data.</strong> In the app: Settings, “See my data”. You read at once what we keep online about you, and you can download it.</li>
  <li><strong>Keep none of your settings online.</strong> Choose to keep them on one of your storages or on your device: the online copy is erased.</li>
  <li><strong>Delete your account.</strong> In the app: Settings, “Delete my account”. Your account, the copy of your settings and anything older versions may have sent (messages, statistics, error reports) are then erased from our servers. Your files are not touched: they stay on your disks. <a href="{{link:delete}}">The detailed steps.</a></li>
  <li><strong>Access your data, have it corrected or erased, object to processing.</strong> If these two buttons are not enough, or if you can no longer sign in, write to {{contactLink}} from your account’s address. We reply within thirty days.</li>
</ul>
<p>If you believe your rights are not respected, you can contact the Swiss Federal Data Protection and Information Commissioner (FDPIC), in Bern. If you live in the European Union, you can also contact the data protection authority of your country.</p>

<h2 id="security">Security</h2>
<p>Exchanges with our servers are encrypted (HTTPS). Each account can write only its own sends, and can read nobody else’s. Your files never go through our servers: they stay on your devices and your storages. Anyone with access to one of these storages can open them: keep it in a safe place.</p>

<h2 id="minors">Minors</h2>
<p>LocaFiles is intended for adults. We do not knowingly collect data about children under 16.</p>

<h2 id="changes">Changes</h2>
<p>If this policy changes, the new version is published on this page, with its date.</p>
`;export{e as default};