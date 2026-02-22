// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const Config=({
  testDir: './tests',
  //retries: 1,
  workers:3,
  timeout:40*1000,
  expect:{
    timeout:60*1000
  },

  reporter: 'html',
  use:{

  browserName:'chromium',
  screenshot : 'on',
  trace: 'retain-on-failure',
  headless: false,


  //video:'on-first-retry'
//ignoreHttpsErrors:true  used for SSL certicates, clicks on advanced
//paermissions:['geolocation]  google wants to know your location allows
  //virewport={width:780,height='600}
  //...devices['iphone17]
  //trace: 'retain-on-failure',//only failed so that it wont consume much memory
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
  },

  
});

module.exports=Config