const { createRunOncePlugin, withProjectBuildGradle } = require('@expo/config-plugins');
const { mergeContents } = require('@expo/config-plugins/build/utils/generateCode');

const NAVER_MAVEN_REPOSITORY = "    maven { url 'https://repository.map.naver.com/archive/maven' }";

function addNaverMapRepository(buildGradle) {
  if (buildGradle.includes('https://repository.map.naver.com/archive/maven')) {
    return buildGradle;
  }

  return mergeContents({
    src: buildGradle,
    newSrc: NAVER_MAVEN_REPOSITORY,
    tag: 'naver-map-maven-repository',
    anchor: /allprojects\s*\{/,
    offset: 2,
    comment: '//',
  }).contents;
}

const withNaverMapMaven = (config) =>
  withProjectBuildGradle(config, (config) => {
    if (config.modResults.language === 'groovy') {
      config.modResults.contents = addNaverMapRepository(config.modResults.contents);
    }

    return config;
  });

module.exports = createRunOncePlugin(
  withNaverMapMaven,
  'with-naver-map-maven',
  '1.0.0'
);
