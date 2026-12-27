#!/usr/bin/env node

const palette = {
  background: "FFFBEB",
  foreground: "1F1F1F",
  comment: "6C664B",
  cyan: "036A96",
  green: "14710A",
  orange: "A34D14",
  pink: "A3144D",
  purple: "644AC9",
  red: "CB3A2A",
  yellow: "846E15",
};

const categories = {
  languages: {
    label: "Languages & runtimes",
    color: "yellow",
    tags: {
      jstag: "JS",
      javatag: "Java",
      pythontag: "Python",
      objectivectag: "Objective-C",
      nodejstag: "Node.js",
      csstag: "CSS",
      sasstag: "SASS",
      lesstag: "LESS",
      stylustag: "Stylus",
    },
  },
  frameworks: {
    label: "Frameworks & libraries",
    color: "purple",
    tags: {
      emberjstag: "EmberJS",
      stenciljstag: "StencilJS",
      backbonetag: "BackboneJS",
      djangotag: "Django",
      springtag: "Spring",
      hibernatetag: "Hibernate",
      reacttag: "React",
      vuejstag: "Vue.js",
      gatsbytag: "Gatsby",
    },
  },
  devops: {
    label: "DevOps & cloud",
    color: "cyan",
    tags: {
      cicdtag: "CI/CD",
      circlecitag: "CircleCI",
      githubactionstag: "GitHub Actions",
      kubernetestag: "Kubernetes",
      amazonsthreetag: "Amazon S3",
      gcptag: "GCP",
      terraformtag: "Terraform",
    },
  },
  data: {
    label: "Data & integration",
    color: "green",
    tags: {
      apitag: "API",
      websockettag: "WebSocket",
      estag: "ElasticSearch",
      sqlitetag: "SQLite",
    },
  },
  platforms: {
    label: "Mobile platforms",
    color: "orange",
    tags: {
      androidtag: "Android",
      iostag: "iOS",
    },
  },
  tools: {
    label: "Tools",
    color: "comment",
    tags: {
      eclipseplugintag: "Plugin Eclipse",
      lotusnotestag: "Lotus Notes",
    },
  },
  crosscutting: {
    label: "Cross-cutting concerns",
    color: "pink",
    tags: {
      internationalizationtag: "i18n",
      accessibilitytag: "a11y",
    },
  },
};

function hexToRgb(hex) {
  return hex.match(/.{2}/g).map((value) => parseInt(value, 16));
}

function luminance(rgb) {
  const [red, green, blue] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first, second) {
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

function badgeTextColor(rgb) {
  const backgroundContrast = contrastRatio(
    luminance(rgb),
    luminance(hexToRgb(palette.background)),
  );
  const foregroundContrast = contrastRatio(
    luminance(rgb),
    luminance(hexToRgb(palette.foreground)),
  );
  return backgroundContrast >= foregroundContrast
    ? "badgebackground"
    : "badgeforeground";
}

const output = [
  "\\usepackage{tikz}",
  `\\definecolor{badgebackground}{HTML}{${palette.background}}`,
  `\\definecolor{badgeforeground}{HTML}{${palette.foreground}}`,
  "",
];

Object.values(categories).forEach(({ label, color, tags }) => {
  const rgb = hexToRgb(palette[color]);
  const textColor = badgeTextColor(rgb);
  output.push(`% ${label}`, "");

  Object.entries(tags)
    .sort(([first], [second]) => first.localeCompare(second))
    .forEach(([tag, text]) => {
      output.push(
        `\\definecolor{${tag}}{RGB}{${rgb.join(",")}}`,
        `\\tikzstyle{${tag}} = [draw=${tag}, fill=${tag}, thin, rectangle, rounded corners=3pt, inner xsep=2pt, inner ysep=1.5pt]`,
        `\\newcommand{\\${tag}}{\\begin{tikzpicture}[baseline=(box.base)]\\node [${tag}] (box){{\\scriptsize \\strut \\color{${textColor}}{\\textbf{${text}}}}};\\end{tikzpicture}}`,
        "",
      );
    });
});

console.log(output.join("\n").trimEnd());
