// English how-to + FAQ copy for the 26 programmatic scenario sub-tool pages.
// Every statement here describes what the component actually does; the scenario
// pages used to ship 24-37 visible words and zero internal links.
//
// The URL prefix of a scenario is not always the registry path of its parent
// tool, and only registry paths get a prerendered page of their own. Link
// targets therefore come from this map instead of from the path prefix.
export const SUBTOOL_PARENT_SLUG = {
  'color-converter': 'color-converter',
  'date-converter': 'date-converter',
  'images-to-pdf': 'images-to-pdf',
  'pdf-split': 'pdf-split',
  'pdf-to-image': 'pdf-to-image',
  'compress-pdf': 'pdf-compress',
  'merge-pdf': 'pdf-merge',
  'docker-run-to-compose': 'docker-run-to-docker-compose-converter',
};

export const SUBTOOL_SCENARIOS = {
  'color-converter/hex-to-rgb': {
    label: 'HEX to RGB',
    h2: 'How to turn a HEX code into RGB',
    intro:
      'DevTol keeps every colour format on one screen. The HEX to RGB page is the full converter with those two rows highlighted, so nothing you convert is hidden behind a tab.',
    steps: [
      'Click the HEX field. It loads with a sample colour so you can see the accepted shape before typing.',
      'Paste your six-digit code, with or without the leading #. The swatch above the fields repaints as you type.',
      'Read the RGB row beside it: the three channel values update on the same keystroke, no convert button involved.',
      'Use the copy control on the RGB row to take the rgb() string straight into your stylesheet.',
    ],
    faqs: [
      {
        q: 'Does the colour leave my browser?',
        a: 'No. Parsing and conversion run in the page itself, so nothing is uploaded and the tool keeps working after the first load even offline.',
      },
      {
        q: 'What happens when I paste an invalid code?',
        a: 'The field is marked invalid and your last working colour stays in place, so a stray character never overwrites values you already copied.',
      },
      {
        q: 'Can I also get HSL or CMYK from the same HEX value?',
        a: 'Yes. HWB, LCH, CMYK and the nearest colour name are listed on the page and each one is editable in both directions.',
      },
      {
        q: 'Is RGB the only output on this page?',
        a: 'No. The same converter shows HEX, RGB, HSL, HWB, LCH, CMYK and the nearest colour name at once, and every one of those rows can be edited as an input.',
      },
    ],
  },

  'color-converter/hex-to-hsl': {
    label: 'HEX to HSL',
    h2: 'How to convert HEX to HSL',
    intro:
      'HSL is the format most design systems reason in: hue, saturation, lightness. This page opens the DevTol converter with the HEX and HSL rows highlighted so you can read the triple directly off the screen.',
    steps: [
      'Clear the sample value out of the HEX field and paste your code.',
      'Watch the HSL row update while you type; it holds the hue in degrees plus saturation and lightness percentages.',
      'Adjust any of the other rows on the page to see the same colour expressed differently.',
      'Copy the hsl() string from the HSL row when the value matches what you need.',
    ],
    faqs: [
      {
        q: 'Is the HSL output rounded?',
        a: 'The converter reports the values the colour library computes from your input, so check the percentages before you commit a token to a design system.',
      },
      {
        q: 'Do I need an account or an API key?',
        a: 'No account, no key, no quota. The page is a static tool that runs the conversion locally in your browser tab.',
      },
      {
        q: 'Which direction works better, HEX to HSL or HSL to HEX?',
        a: 'Both. The same fields are editable in either order, so you can start from whichever notation you already have.',
      },
      {
        q: 'Which formats sit beside HSL here?',
        a: 'HEX, RGB, HWB, LCH, CMYK and the closest named colour stay visible next to HSL, so you can read the angle-and-percent form against the channel form without switching views.',
      },
    ],
  },

  'color-converter/rgb-to-hex': {
    label: 'RGB to HEX',
    h2: 'How to convert RGB values into a HEX code',
    intro:
      'Drop in three channel numbers and read the six-digit code back. The RGB to HEX page is the full DevTol converter with those two rows highlighted, and the colour picker beside them if you would rather drag for a value.',
    steps: [
      'Click the RGB field and enter your channels, keeping them in red, green, blue order.',
      'The HEX row rewrites itself as you type, in lowercase six-digit form.',
      'Click the copy control on the HEX row to take the code without the surrounding label.',
      'Use the picker above the fields when you are matching a colour by eye instead of by number.',
    ],
    faqs: [
      {
        q: 'Are out-of-range channel values rejected?',
        a: 'The field validates its input and flags what it cannot parse, leaving your previous valid colour on screen rather than guessing.',
      },
      {
        q: 'Will my colours be logged anywhere?',
        a: 'Nothing is transmitted. The conversion happens in browser memory, which is why the page also works on a machine with no connection.',
      },
      {
        q: 'Can I convert the other way on this page?',
        a: 'Yes, the HEX row is editable too, so the pair works in both directions without reloading.',
      },
      {
        q: 'Does the page keep the decimal channels separate?',
        a: 'Yes. The RGB row holds red, green and blue as three decimal values while the HEX row shows the paired result, so you can check one channel without recalculating the colour by hand.',
      },
    ],
  },

  'color-converter/rgb-to-hsl': {
    label: 'RGB to HSL',
    h2: 'How to convert RGB to HSL',
    intro:
      'When a colour arrives as RGB but your tokens are written in HSL, this page does the re-notation without a round trip through a design tool. Both rows stay on screen next to the rest of the formats.',
    steps: [
      'Type your three RGB channels into the RGB field.',
      'Read hue, saturation and lightness from the HSL row as you type.',
      'Compare against the swatch to confirm the perceptual match before you copy.',
      'Copy the hsl() notation for your stylesheet, or the raw numbers if your build expects them.',
    ],
    faqs: [
      {
        q: 'Why does the hue change when I only edit lightness?',
        a: 'Hue, saturation and lightness describe the same colour together, so editing one row recomputes the others; the HEX and RGB rows stay in agreement with the result.',
      },
      {
        q: 'Does the tool handle greys and pure blacks?',
        a: 'Grey values carry an undefined hue by definition, so expect the saturation and lightness figures to do the work rather than a meaningful hue angle.',
      },
      {
        q: 'Is there a limit on conversions?',
        a: 'No daily cap and no rate limit, because nothing is sent to a server.',
      },
      {
        q: 'Why does the hue carry a degree sign?',
        a: 'Hue is an angle on the colour wheel, so the HSL row prints it in degrees and leaves saturation and lightness as percentages. RGB and HEX stay locked to the same colour beside it.',
      },
    ],
  },

  'docker-run-to-compose/nginx': {
    label: 'Nginx',
    h2: 'How to convert an Nginx docker run command to Compose',
    intro:
      'The Nginx preset loads a real web-server command into the converter: ports 80 and 443 published, /var/www/html and /etc/nginx/conf.d mounted read-only, --restart always, on the nginx:alpine image.',
    steps: [
      'Press the Nginx preset button to fill the command field, or paste your own nginx run line over it.',
      'Read the YAML block below: the service takes the image, the port mappings and the two bind mounts.',
      'Check the notice area under the output for any flag the converter reports as not translatable.',
      'Copy the YAML or press Download docker-compose.yml.',
    ],
    faqs: [
      {
        q: 'Why keep the config mount read-only?',
        a: 'The preset mirrors how nginx is normally run: the container reads your host config and static files without writing back to them, so the Compose service keeps the same :ro flag.',
      },
      {
        q: 'Does the converter invent settings my command is missing?',
        a: 'It translates the flags you give it. Anything it cannot express in Compose is listed rather than silently dropped, so review the alerts before you commit the file.',
      },
      {
        q: 'Is my command sent anywhere?',
        a: 'Translation runs in the browser through the composerize library in the page, so a command full of internal hostnames and mount paths never leaves your machine.',
      },
      {
        q: 'Does the nginx preset publish anything besides ports?',
        a: 'Yes. The command mounts two host paths read-only alongside 80 and 443, and the converter keeps those mounts. Compose simply moves them under a volumes key on the service.',
      },
    ],
  },

  'docker-run-to-compose/postgres': {
    label: 'PostgreSQL',
    h2: 'How to convert a PostgreSQL docker run command to Compose',
    intro:
      'The PostgreSQL preset carries a postgres:16-alpine server with port 5432 published, POSTGRES_USER, POSTGRES_PASSWORD and POSTGRES_DB set, and a named pgdata volume on /var/lib/postgresql/data.',
    steps: [
      'Click the PostgreSQL preset, then swap the sample credentials in the command field for your own.',
      'Convert and inspect the service block: environment keys become the compose environment map.',
      'Confirm the pgdata volume lands under both the service mounts and the top-level volumes section.',
      'Download docker-compose.yml once the restart policy and port match what you ran.',
    ],
    faqs: [
      {
        q: 'Why does the data need a named volume?',
        a: 'Without it, removing the container removes the cluster directory with it. The preset keeps the database in a named volume so the compose file survives a recreate.',
      },
      {
        q: 'Should I commit the sample password?',
        a: 'No. Treat the preset values as placeholders and move them into an env file before the compose file goes into version control.',
      },
      {
        q: 'Will the converter preserve my custom flags?',
        a: 'Anything the tool recognises is translated; anything it does not is surfaced in the notice list instead of disappearing from your file.',
      },
      {
        q: 'What happens to the named volume in the compose file?',
        a: 'The pgdata volume from the run command becomes a top-level volumes entry for the service, which is what keeps the database alive when the container itself is rebuilt.',
      },
    ],
  },

  'docker-run-to-compose/redis': {
    label: 'Redis',
    h2: 'How to convert a Redis docker run command to Compose',
    intro:
      'The Redis preset runs redis:7-alpine with a server command appended: port 6379 published, a redis-data volume on /data, --appendonly yes and a requirepass value.',
    steps: [
      'Open the page and press the Redis preset button to load the command.',
      'Replace the sample requirepass argument in the field with your own, or drop it if the cache is not exposed.',
      'Convert and check that the trailing server arguments land in the compose command key rather than the environment.',
      'Copy or download the resulting YAML.',
    ],
    faqs: [
      {
        q: 'Why do arguments after the image name matter?',
        a: 'redis-server --appendonly yes is a container command, not an environment variable, so the Compose service needs it under command for persistence to survive a restart.',
      },
      {
        q: 'Does the preset give me append-only persistence by default?',
        a: 'Yes, the sample command passes --appendonly yes together with the /data volume, which is the pairing that actually keeps writes on disk.',
      },
      {
        q: 'Can I convert a Redis command with my own flags?',
        a: 'Paste over the preset and convert as usual; flags the tool cannot express appear in the notice area below the output.',
      },
      {
        q: 'Where do the command flags go in compose?',
        a: 'They stay with the service. Append-only mode and requirepass move into the command list of the service block, which is the readable place for them in a compose file.',
      },
    ],
  },

  'docker-run-to-compose/mysql': {
    label: 'MySQL',
    h2: 'How to convert a MySQL docker run command to Compose',
    intro:
      'The MySQL preset ships a mysql:8.0 server on port 3306 with root and application credentials in environment keys and a mysql-data volume on /var/lib/mysql.',
    steps: [
      'Press the MySQL preset button to load the sample run command into the field.',
      'Edit the MYSQL_ROOT_PASSWORD, MYSQL_USER, MYSQL_PASSWORD and MYSQL_DATABASE values in place.',
      'Convert, then verify the environment map and the volume mount both made it into the service.',
      'Download the compose file and add the top-level volume declaration if your stack needs an external one.',
    ],
    faqs: [
      {
        q: 'Which variables actually matter on first boot?',
        a: 'The MYSQL_* environment keys initialise the instance. They are read when the data directory is empty, so changing them later does not rewrite an existing volume.',
      },
      {
        q: 'Is a password in a compose file safe?',
        a: 'Keep the placeholder in the file you commit and supply the real value through an env file or a secret store at deploy time.',
      },
      {
        q: 'Does the tool need my database reachable?',
        a: 'No connection is made. The command text is parsed locally in your browser and turned into YAML.',
      },
      {
        q: 'Does the preset add a health check?',
        a: 'No. Only what the docker run command already says is converted, and that restraint is the point: the tool does not invent service definitions your original command never asked for.',
      },
    ],
  },

  'docker-run-to-compose/mongodb': {
    label: 'MongoDB',
    h2: 'How to convert a MongoDB docker run command to Compose',
    intro:
      'The MongoDB preset runs the mongo image on port 27017 with root credential environment keys and a mongodb-data volume mounted at /data/db.',
    steps: [
      'Click the MongoDB preset to fill the command field.',
      'Change the sample root username and password, and pin the image tag if your deployment is not tracking latest.',
      'Convert and confirm the port, environment block and /data/db mount appear in the service.',
      'Copy the YAML or download docker-compose.yml.',
    ],
    faqs: [
      {
        q: 'Should I replace mongo:latest?',
        a: 'For anything beyond a throwaway local instance, yes. An unpinned tag lets a server patch change your database version on the next pull.',
      },
      {
        q: 'Why is /data/db the path that matters?',
        a: 'That is where the image stores its database files, so a volume anywhere else leaves the data on the container layer.',
      },
      {
        q: 'Can I convert a command with auth already configured?',
        a: 'Paste it over the preset. Flags the converter cannot map to Compose are listed in the notice area instead of being dropped.',
      },
      {
        q: 'Is the data directory stored anywhere?',
        a: 'The preset runs the latest mongo image with no volume mount, so unless you add one the database files live inside the container and disappear when it is removed.',
      },
    ],
  },

  'docker-run-to-compose/rabbitmq': {
    label: 'RabbitMQ',
    h2: 'How to convert a RabbitMQ docker run command to Compose',
    intro:
      'The RabbitMQ preset uses the management image and publishes both ports: 5672 for AMQP traffic and 15672 for the web management UI, with default credentials in environment keys.',
    steps: [
      'Press the RabbitMQ preset button to load the command.',
      'Set your own RABBITMQ_DEFAULT_USER and RABBITMQ_DEFAULT_PASS values in the field.',
      'Convert and check that both port mappings survive into the compose service.',
      'Download the YAML, then add a volume for /var/lib/rabbitmq if queues must outlive the container.',
    ],
    faqs: [
      {
        q: 'Why two ports?',
        a: 'Applications connect over AMQP on 5672 while you browse the management interface on 15672; the management image is what serves the second one.',
      },
      {
        q: 'Does the preset persist queues?',
        a: 'No volume is included in the sample command, so queues and acknowledgements live on the container layer until you mount /var/lib/rabbitmq yourself.',
      },
      {
        q: 'Is exposing 15672 a good idea?',
        a: 'Bind it to loopback or put it behind a proxy rather than publishing it openly, particularly while it still carries default credentials.',
      },
      {
        q: 'Which ports end up in the compose file?',
        a: 'Both of them: 5672 for AMQP traffic and 15672 for the management interface, taken from the published ports in the run command. No volume is mounted, so queues do not outlive the container.',
      },
    ],
  },

  'docker-run-to-compose/wordpress': {
    label: 'WordPress',
    h2: 'How to convert a WordPress docker run command to Compose',
    intro:
      'The WordPress preset publishes 8080 on the container port 80, mounts wp-data at /var/www/html, and points WORDPRESS_DB_HOST at db:3306, which assumes a database service beside it.',
    steps: [
      'Open the page and press the WordPress preset button.',
      'Convert, then add the database service the env keys refer to, since the preset only describes the web container.',
      'Align the DB user, password and database name with whatever your database service declares.',
      'Download docker-compose.yml and review the two services together.',
    ],
    faqs: [
      {
        q: 'Why does the generated file not include a database?',
        a: 'A single run command describes a single container. The db:3306 host is a Compose-era reference, so the database service is yours to add.',
      },
      {
        q: 'Does mounting /var/www/html keep my plugins?',
        a: 'That is the path the volume preserves, covering core, themes and uploads together, which is what makes the site survive a container recreate.',
      },
      {
        q: 'Is port 8080 required?',
        a: 'It is the sample host port so the container can sit behind another web server. Change the left side of the mapping to publish it elsewhere.',
      },
      {
        q: 'How is the database connected?',
        a: 'The service reaches a host named db through the WORDPRESS_DB_HOST variable, and the command publishes port 8080 on your machine, so the compose file carries both the dependency and the port.',
      },
    ],
  },

  'date-converter/iso-to-unix-timestamp': {
    label: 'ISO to Unix',
    h2: 'How to convert an ISO 8601 date to a Unix timestamp',
    intro:
      'This page opens the DevTol date converter with the input format pre-selected as ISO 8601. The full table of ten output formats stays visible underneath, so you get seconds, milliseconds and the human-readable forms at once.',
    steps: [
      'Paste your ISO string into the input field, for example 2026-12-10T07:41:00Z.',
      'Read the Unix timestamp row for epoch seconds and the Timestamp row for milliseconds.',
      'Check the UTC and local rows beside them to confirm the offset is being handled the way your system expects.',
      'Copy the row you need with its copy control.',
    ],
    faqs: [
      {
        q: 'Seconds or milliseconds?',
        a: 'The converter emits both: the Unix timestamp row is seconds since the epoch, the Timestamp row is the same instant in milliseconds.',
      },
      {
        q: 'What if I leave the field empty?',
        a: 'The tool falls back to the current time, so an empty field shows now rather than an error.',
      },
      {
        q: 'Does an ISO string without an offset get assumed to be UTC?',
        a: 'Parsing follows the same rules the browser date handling uses, so add an explicit Z or +HH:MM offset when the distinction matters to your data.',
      },
      {
        q: 'What else can I convert from this page?',
        a: 'The sibling pages run the same instants the other way: Unix timestamp to ISO and Unix timestamp to UTC. Each one links back here, so a check in either direction is one click away.',
      },
    ],
  },

  'date-converter/unix-timestamp-to-iso': {
    label: 'Unix to ISO',
    h2: 'How to turn a Unix timestamp into ISO 8601',
    intro:
      'The Unix to ISO page presets the input format to epoch seconds so a bare number is read as a timestamp rather than guessed at. The ISO 8601 row then holds the string you can paste into an API payload.',
    steps: [
      'Enter the timestamp in the input field. The format selector is already set to Unix timestamp.',
      'Read the ISO 8601 row for the standard datetime string.',
      'Compare the UTC row if you need to see the same instant without the offset notation.',
      'Copy whichever row your code expects.',
    ],
    faqs: [
      {
        q: 'My thirteen-digit number produced the wrong year. Why?',
        a: 'The field recognises the length of the value and switches to millisecond parsing for longer inputs, so a seconds value and a milliseconds value do not render the same date.',
      },
      {
        q: 'Is the conversion timezone-aware?',
        a: 'The rows are labelled with the notation they produce, so read the ISO and UTC rows side by side to see both representations of the same instant.',
      },
      {
        q: 'Does anything get sent to a server?',
        a: 'No. Dates are parsed locally, which makes the page safe for timestamps pulled from production logs.',
      },
      {
        q: 'Can I go back from the ISO string?',
        a: 'Yes. The ISO to Unix timestamp page takes the text form and returns the number, so the two pages work as a round trip without leaving the site or rewriting anything by hand.',
      },
    ],
  },

  'date-converter/unix-timestamp-to-utc': {
    label: 'Unix to UTC',
    h2: 'How to convert a Unix timestamp to UTC',
    intro:
      'Epoch values have no timezone of their own, which is why a UTC reading is usually the one you want to quote. This page presets the input as a Unix timestamp and keeps the UTC row in view.',
    steps: [
      'Type or paste your epoch value into the input field.',
      'Read the UTC format row for the day-of-week, date and time in Coordinated Universal Time.',
      'Cross-check the ISO 8601 row below it if you need the machine-readable form of the same instant.',
      'Copy the row you intend to quote.',
    ],
    faqs: [
      {
        q: 'Why does the local row show a different clock time?',
        a: 'Your machine reports the instant in its own offset, which is exactly what the UTC row lets you strip away.',
      },
      {
        q: 'Will a negative timestamp work?',
        a: 'Values before the epoch describe dates before 1970, so read the output carefully rather than assuming a parse failure.',
      },
      {
        q: 'Does the page round the value?',
        a: 'The rows render the instant the input describes; the millisecond row is where sub-second precision shows up.',
      },
      {
        q: 'What if I paste a millisecond value?',
        a: 'A thirteen digit number is read as milliseconds, so a ten digit seconds value and its millisecond twin land on the same instant. Count the digits first if the date looks centuries away.',
      },
    ],
  },

  'compress-pdf/100kb': {
    label: 'Compress to 100 KB',
    h2: 'How to get a PDF under 100 KB',
    intro:
      'DevTol shrinks a PDF by re-rendering every page as a JPEG at the quality you set and rebuilding the file in the browser. Reaching a hard limit like 100 KB takes an iteration or two, because quality drives size rather than the reverse.',
    steps: [
      'Click the drop area and choose your PDF. The file is read locally and never uploaded.',
      'Pull the quality slider down. It runs from 10 to 100 in steps of five, starting at 70.',
      'Press Compress and compare the Original Size and Compressed Size figures shown under the controls.',
      'If you are still above 100 KB, lower the quality once more and run it again before you download.',
    ],
    faqs: [
      {
        q: 'Is hitting exactly 100 KB guaranteed?',
        a: 'No. The slider sets image quality, not a byte budget, so treat the pair of size figures as your feedback loop and step the quality down until you clear the limit.',
      },
      {
        q: 'What happens to selectable text?',
        a: 'Each page becomes a photograph of itself, so the text is no longer selectable or searchable afterwards. Keep your original if that matters.',
      },
      {
        q: 'Which files shrink best?',
        a: 'Scans and image-heavy decks lose the most weight. A text-only report is already small and gains little from another JPEG pass.',
      },
      {
        q: 'Does the tool guarantee exactly 100 KB?',
        a: 'No. This is a quality-based compressor rather than a target-size calculator: you move the slider and run it again until the file is small enough to attach. Aiming under the limit costs one extra pass.',
      },
    ],
  },

  'compress-pdf/200kb': {
    label: 'Compress to 200 KB',
    h2: 'How to compress a PDF to 200 KB',
    intro:
      'A 200 KB ceiling is common for portal uploads and email attachments. This page covers the same local compressor, described for that target: set a quality, read the resulting size, and repeat until the file fits.',
    steps: [
      'Select your PDF through the upload area. Nothing leaves the tab while it parses.',
      'Start near the middle of the quality slider rather than at the bottom, so the first pass shows you how much headroom you have.',
      'Run Compress and read both size statistics side by side.',
      'Step the quality down and re-run until Compressed Size sits below 200 KB, then download compressed.pdf.',
    ],
    faqs: [
      {
        q: 'Why not just type the target size?',
        a: 'There is no size-solving step in the tool, and claiming one would be misleading. The quality control is honest about what it changes, and the size readout tells you whether it was enough.',
      },
      {
        q: 'Can I undo the compression?',
        a: 'The original file is untouched on your disk, so re-upload it and try a higher quality whenever the result looks too soft.',
      },
      {
        q: 'Does lowering quality hurt colour?',
        a: 'Aggressive settings introduce visible banding in gradients and photographs, so stop at the highest quality that clears your limit.',
      },
      {
        q: 'Where is the quality control?',
        a: 'A slider runs from 10 to 100 in steps of five, with seventy as the default. Lower values shrink the file faster, so raise it again if banding shows up in a chart or a screenshot.',
      },
    ],
  },

  'compress-pdf/500kb': {
    label: 'Compress to 500 KB',
    h2: 'How to reduce a PDF to 500 KB',
    intro:
      'At 500 KB most documents have room to stay readable. The compressor works the same way here: pages are rasterised to JPEG at your chosen quality and reassembled by pdf-lib inside the browser.',
    steps: [
      'Pick your PDF in the upload area.',
      'Try a moderately reduced quality first; a 500 KB target usually clears well before the slider gets low.',
      'Press Compress and check the Compressed Size figure against your limit.',
      'Download compressed.pdf, or lower the quality once more and re-run if you are still over.',
    ],
    faqs: [
      {
        q: 'Will a 500 KB target keep scans legible?',
        a: 'Text pages stay readable at moderate quality, but small footnotes and thin strokes are the first casualties, so open the result before you send it.',
      },
      {
        q: 'Is there a file size or page limit?',
        a: 'There is no quota or account gate; the ceiling is your own machine, since rendering happens in browser memory.',
      },
      {
        q: 'Are my documents uploaded to a server?',
        a: 'No upload occurs at any step, which is the reason the tool also works with the network disconnected after the page loads.',
      },
      {
        q: 'Will the text stay selectable after compression?',
        a: 'No. Each page is rendered to an image before the document is packed again, which is what makes the file smaller and what turns live text into pixels. Check a paragraph you might need to copy.',
      },
    ],
  },

  'compress-pdf/1mb': {
    label: 'Compress to 1 MB',
    h2: 'How to compress a PDF to 1 MB',
    intro:
      'A 1 MB limit is generous enough that one pass usually lands it. This is the same client-side compressor: quality in, rasterised pages out, rebuilt with pdf-lib on your machine.',
    steps: [
      'Choose the PDF through the dashed upload area.',
      'Set the quality slider and press Compress.',
      'Read the two size statistics to see the ratio you achieved.',
      'Download compressed.pdf once it sits under a megabyte.',
    ],
    faqs: [
      {
        q: 'What is the trade-off at this size?',
        a: 'With a megabyte to work in you can keep quality high. Save the extra reduction for files that genuinely need it, since every pass discards detail.',
      },
      {
        q: 'Does the tool preserve bookmarks and form fields?',
        a: 'Pages are re-embedded as images, so interactive content is not carried through. Export the original if you depend on a fillable form.',
      },
      {
        q: 'Why does my file barely change?',
        a: 'A document that is already mostly vector text has little to compress, and rasterising it can even make it larger. Check the two figures before you commit to the result.',
      },
      {
        q: 'Does my file get uploaded to a server?',
        a: 'Nothing is sent anywhere. The compression runs inside the browser tab, which is why the page works on a contract, an ID scan or a payslip you would not put on a conversion site.',
      },
    ],
  },

  'images-to-pdf/jpg-to-pdf': {
    label: 'JPG to PDF',
    h2: 'How to turn JPG photos into one PDF',
    intro:
      'JPEG files go into the PDF without a re-encode step, so the pixels you captured are the pixels in the document. Add several images and they become consecutive pages of a single file.',
    steps: [
      'Press the upload area in the Upload Images card and select one or more JPEG files.',
      'Reorder them with the arrows in the Image Order list, or remove any you no longer want.',
      'Run the conversion; each page is sized to that image with no margin added.',
      'Download images.pdf from the Result card.',
    ],
    faqs: [
      {
        q: 'Are my photos resized or cropped?',
        a: 'Neither. A page is created at the pixel dimensions of the image and the picture is drawn across the whole of it.',
      },
      {
        q: 'Do the images get uploaded?',
        a: 'Embedding happens inside the browser tab through pdf-lib, so originals stay on your device.',
      },
      {
        q: 'Can I mix formats in one batch?',
        a: 'The picker accepts any image type. PNG and JPEG are embedded directly, while other formats are rasterised through a canvas first.',
      },
      {
        q: 'Will the images be centred on an A4 page?',
        a: 'No. Each image sets its own page size, so a wide screenshot produces a wide page and nothing is cropped or padded. Frame the image to the paper you want before converting it.',
      },
    ],
  },

  'images-to-pdf/png-to-pdf': {
    label: 'PNG to PDF',
    h2: 'How to convert PNG files to PDF',
    intro:
      'PNG files are embedded losslessly when pdf-lib accepts them, which keeps screenshots and line art crisp. If a particular file cannot be embedded directly, the tool falls back to a canvas pass.',
    steps: [
      'Select your PNGs in the Upload Images card; the picker takes multiple files at once.',
      'Set the page order with the arrows beside each entry.',
      'Convert, and note that every page matches its own image dimensions rather than a fixed paper size.',
      'Save the result as images.pdf.',
    ],
    faqs: [
      {
        q: 'What happens to transparency?',
        a: 'A canvas fallback flattens the image onto an opaque background, so expect white where you had alpha if that path is taken.',
      },
      {
        q: 'Is there a page size setting?',
        a: 'No page size, orientation or margin control exists in this tool. Crop or place your artwork on the canvas you want before converting.',
      },
      {
        q: 'Do large screenshots slow it down?',
        a: 'Everything runs on your own hardware, so very tall captures take longer to embed than a phone photo would.',
      },
      {
        q: 'Can I include more than one image?',
        a: 'Yes. Add every file before you convert and each one becomes a page in the order listed, so a set of screenshots builds into one document in a single pass instead of one at a time.',
      },
    ],
  },

  'merge-pdf/combine-two-pdfs': {
    label: 'Combine two PDFs',
    h2: 'How to merge two PDF files into one',
    intro:
      'Two documents, one file, no upload. DevTol appends the pages of each PDF in the order they appear in the list, using pdf-lib entirely inside your browser tab.',
    steps: [
      'Open the Upload PDF Files card and select both documents; the picker takes several at once.',
      'Check the Files to Merge list, which shows each name and size. The tool needs at least two files.',
      'Remove anything you added by mistake with the remove control beside it.',
      'Run the merge and download merged.pdf.',
    ],
    faqs: [
      {
        q: 'Can I reorder the files before merging?',
        a: 'The list keeps the order you added them in and offers removal, so add them in the sequence you want and take out anything that lands wrongly.',
      },
      {
        q: 'Does merging re-compress my pages?',
        a: 'Pages are copied rather than rasterised, so the content of each document stays as it was.',
      },
      {
        q: 'Are the files sent to a server?',
        a: 'No. Reading, copying and writing all happen locally, which is why the merge still works offline.',
      },
      {
        q: 'Can I rearrange pages before merging?',
        a: 'No. The files join in the order you add them, and the list has no drag handle, so sequence them before uploading. Split and rebuild instead if the order came out wrong.',
      },
    ],
  },

  'merge-pdf/merge-scanned-documents': {
    label: 'Merge scans',
    h2: 'How to combine scanned documents into one PDF',
    intro:
      'A scanner that emits one small PDF per page is the usual reason for this task. DevTol concatenates those files in list order, which keeps already-scanned image pages intact instead of re-photographing them. Nothing is run through OCR, so a document that needs searchable text still needs a recognition pass elsewhere.',
    steps: [
      'Select the scanned PDFs together in the Upload PDF Files card.',
      'Confirm every page you expect appears in the Files to Merge list, and remove duplicates.',
      'Merge; pages are copied as they are rather than rasterised again.',
      'Download the single merged.pdf.',
    ],
    faqs: [
      {
        q: 'Is there a de-skew or clean-up step?',
        a: 'No. This tool concatenates files; correcting a crooked scan belongs to whatever you scanned with, before the merge.',
      },
      {
        q: 'Will merging make my scans blurry?',
        a: 'It should not. Copying pages leaves the embedded images at their original resolution, unlike a compress pass that re-renders each page.',
      },
      {
        q: 'How many files can I merge?',
        a: 'There is no fixed count, only the practical limit of your device memory, since every document is read locally.',
      },
      {
        q: 'How is the merged file built?',
        a: 'Each page is copied into a new document in the order you supplied, so nothing in your originals is altered and the result can be thrown away and rebuilt from the same files at any time.',
      },
    ],
  },

  'pdf-split/extract-pages': {
    label: 'Extract pages',
    h2: 'How to pull selected pages out of a PDF',
    intro:
      'The extract-pages flow reads your PDF locally and writes the pages you name into a new document. Ranges and single pages mix freely in the same field.',
    steps: [
      'Choose the source PDF in the upload area.',
      'Type the pages you want in the range field, using the pattern shown in the placeholder, such as 1-3, 5, 7-9.',
      'Start the extraction; the default range covers the whole document, so replace it.',
      'Download extracted.pdf from the Result card.',
    ],
    faqs: [
      {
        q: 'What happens if I ask for a page the file does not have?',
        a: 'Numbers outside the document are ignored rather than raising an error, so verify the page count when the output looks short.',
      },
      {
        q: 'Can I get one file per page?',
        a: 'No. The selected pages are written together into a single PDF; run the tool again with a different range for a second file.',
      },
      {
        q: 'Does extraction affect the original?',
        a: 'Your source file stays untouched on disk. Only the new PDF is produced, and no copy of either is uploaded.',
      },
      {
        q: 'Do I get one file per page?',
        a: 'No. Whatever range you type is written into a single extracted.pdf, so pulling pages one to three and seven to nine gives you one document holding both parts rather than two files.',
      },
    ],
  },

  'pdf-split/split-by-range': {
    label: 'Split by range',
    h2: 'How to split a PDF by page range',
    intro:
      'This is the same page-range tool, described for splitting a long document into a section you actually need. Worth being precise: the output is one PDF holding the pages you listed, not several files.',
    steps: [
      'Load the PDF you want to divide.',
      'Enter the range for the first section, for example 1-12, and run it.',
      'Repeat with the next range to produce the following section as its own download.',
      'Keep each result; they are separate files in your downloads folder.',
    ],
    faqs: [
      {
        q: 'Why do I get one file instead of a zip of sections?',
        a: 'The tool writes the pages named in a single range field into one document. Producing several files from one run is not implemented, so a range means one section per run.',
      },
      {
        q: 'Can I reorder pages while splitting?',
        a: 'No. The tool copies the pages you request in their existing order.',
      },
      {
        q: 'Is a 500-page PDF workable?',
        a: 'Parsing happens in your browser, so very large documents take longer and use memory proportional to their size.',
      },
      {
        q: 'Can I split a scan the same way?',
        a: 'Yes. The tool works on page numbers and not on content, so a scanned contract splits exactly like a typed report and each part keeps the pages it was given.',
      },
    ],
  },

  'pdf-to-image/pdf-to-jpg': {
    label: 'PDF to JPG',
    h2: 'How to convert PDF pages to JPEG images',
    intro:
      'Choosing JPEG here renders every page onto a canvas and exports it as a compressed photograph, which suits pages you intend to embed in a web page or attach as a picture.',
    steps: [
      'Select the PDF in the upload area.',
      'Set the format control to JPG before you start.',
      'Press Convert and follow the progress bar; each page renders at twice the base page scale.',
      'Click a single preview to download that page, or use Download All as ZIP for pdf-pages.zip.',
    ],
    faqs: [
      {
        q: 'Can I choose the DPI?',
        a: 'No resolution control exists. Pages render at a fixed 2x scale, roughly 144 dots per inch against the standard 72-point page, and the JPEG pass is encoded at high quality.',
      },
      {
        q: 'Is the ZIP compressed?',
        a: 'The archive is written in store mode, so the files inside keep their JPEG size rather than shrinking further.',
      },
      {
        q: 'Do my pages get uploaded?',
        a: 'Rendering runs through pdf.js in the tab. Nothing is transmitted, and the download links point at blobs held in your browser.',
      },
      {
        q: 'Can I choose the resolution?',
        a: 'No. Pages render at a fixed 2x scale, which is about 144 pixels per inch and suits screens and slides. A 300 DPI print file still needs a desktop tool with a resolution setting.',
      },
    ],
  },

  'pdf-to-image/pdf-to-png': {
    label: 'PDF to PNG',
    h2: 'How to convert PDF pages to PNG images',
    intro:
      'PNG keeps pages lossless, which is what you want for line drawings, code listings and diagrams where JPEG banding would be visible. It is also the default format on this tool.',
    steps: [
      'Pick your PDF in the upload area.',
      'Leave the format control on PNG.',
      'Run Convert and wait for the preview grid to fill, one tile per page.',
      'Click a tile for that page alone, or press Download All as ZIP.',
    ],
    faqs: [
      {
        q: 'Why are PNG files larger than JPG here?',
        a: 'PNG stores the pixels without lossy compression, so pages dominated by photographs grow considerably. Use the JPEG variant when size matters more than edge sharpness.',
      },
      {
        q: 'Is the page background transparent?',
        a: 'The renderer does not paint an extra background layer, so what you see depends on the page content itself rather than a transparency setting you can change.',
      },
      {
        q: 'How sharp are the images?',
        a: 'Every page renders at a fixed 2x scale, and there is no control to raise or lower it.',
      },
      {
        q: 'How are the images delivered?',
        a: 'Every page becomes its own file and the set arrives in a ZIP written in store mode, so the archive is as heavy as the images inside it. Expect a large download from a long document.',
      },
    ],
  },
};

// Card text for the links a parent tool page shows to its scenario pages.
// Kept separate from the article prose so the card is not a copy of the
// child page's own meta description.
export const SUBTOOL_CARD_BLURB = {
  'color-converter/hex-to-rgb': 'Read the rgb() triple straight off a pasted hex code.',
  'color-converter/hex-to-hsl': 'Hex in, hue-saturation-lightness out for design tokens.',
  'color-converter/rgb-to-hex': 'Three channel numbers in, six-digit code out.',
  'color-converter/rgb-to-hsl': 'Re-notation from channel values to hue, saturation, lightness.',
  'date-converter/iso-to-unix-timestamp': 'Epoch seconds and milliseconds from an ISO 8601 string.',
  'date-converter/unix-timestamp-to-iso': 'Standard datetime string from an epoch value.',
  'date-converter/unix-timestamp-to-utc': 'The same instant stripped of your local offset.',
  'docker-run-to-compose/nginx': 'Ports 80 and 443 plus two read-only mounts, as YAML.',
  'docker-run-to-compose/postgres': 'Postgres 16 with credentials and a named data volume.',
  'docker-run-to-compose/redis': 'Append-only persistence and a requirepass argument.',
  'docker-run-to-compose/mysql': 'MySQL 8 environment keys and its data volume.',
  'docker-run-to-compose/mongodb': 'Root credentials, port 27017, and /data/db on a volume.',
  'docker-run-to-compose/rabbitmq': 'AMQP plus the management UI port in one service.',
  'docker-run-to-compose/wordpress': 'The web container and the database service it expects.',
  'compress-pdf/100kb': 'Step the quality down until the file clears 100 KB.',
  'compress-pdf/200kb': 'Portal upload limits, handled with a size readout.',
  'compress-pdf/500kb': 'Room to stay readable while halving the file.',
  'compress-pdf/1mb': 'One pass usually lands a megabyte.',
  'images-to-pdf/jpg-to-pdf': 'Several photos become consecutive pages, re-encoded nowhere.',
  'images-to-pdf/png-to-pdf': 'Screenshots and line art kept crisp in one document.',
  'merge-pdf/combine-two-pdfs': 'Two documents appended in the order you add them.',
  'merge-pdf/merge-scanned-documents': 'Per-page scan files concatenated without another raster pass.',
  'pdf-split/extract-pages': 'Ranges and single pages written into a new PDF.',
  'pdf-split/split-by-range': 'One section per run, then repeat for the next.',
  'pdf-to-image/pdf-to-jpg': 'Compressed page images, singly or as a ZIP.',
  'pdf-to-image/pdf-to-png': 'Lossless page renders for diagrams and code.',
};
