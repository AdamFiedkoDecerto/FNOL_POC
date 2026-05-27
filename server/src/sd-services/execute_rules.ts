// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import cookieParser from 'cookie-parser'; //_splitter_
import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../services/SDBaseService'; //_splitter_
import { TracerService } from '../services/TracerService'; //_splitter_
import log from '../utils/Logger'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class execute_rules {
  private sdService = new SDBaseService();
  private tracerService = new TracerService();
  private app;
  private serviceBasePath: string;
  private generatedMiddlewares: Object;
  private serviceName: string;

  private globalTimers: any;
  private constructor(
    app,
    generatedeMiddlewares,
    routeCall,
    middlewareCall,
    globalTimers
  ) {
    this.serviceName = 'execute_rules';
    this.app = app;
    this.serviceBasePath = this.app.settings.base;
    this.generatedMiddlewares = generatedeMiddlewares;
    this.globalTimers = globalTimers;
  }

  static getInstance(
    app?,
    generatedeMiddlewares?,
    routeCall?,
    middlewareCall?,
    globalTimers?
  ) {
    if (!instance) {
      instance = new execute_rules(
        app,
        generatedeMiddlewares,
        routeCall,
        middlewareCall,
        globalTimers
      );
    }
    instance.mountCalls(routeCall, middlewareCall);
    return instance;
  }

  private mountCalls(routeCall, middlewareCall) {
    if (routeCall) {
      this.mountAllPaths();
      this.mountAllListeners();
    }
    if (middlewareCall) {
      this.generatedMiddlewares[this.serviceName] = {};
      this.mountAllMiddlewares();
      this.mountTimers();
    }
  }

  async mountAllListeners() {
    //append_listeners
  }

  async mountTimers() {
    //appendnew_flow_execute_rules_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: execute_rules');
    //appendnew_flow_execute_rules_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: execute_rules');

    this.app['get'](
      `${this.serviceBasePath}/execute-rules`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_dtdh6iDOFUoSEtLq(bh, parentSpanInst);
          //appendnew_next_sd_8XwYlxcTLnomldQ0
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_8XwYlxcTLnomldQ0');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_execute_rules_HttpIn
  }
  //   service flows_execute_rules

  //appendnew_flow_execute_rules_start

  async sd_dtdh6iDOFUoSEtLq(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_dtdh6iDOFUoSEtLq',
      parentSpanInst
    );
    try {
      bh.local.body = {
        workflowId: 'd107cb79-f892-4da5-936a-95373446c4d5',
        version: '1.0.0',
        inputObj: {
          accidentNumber: `${bh.input.body.accidentNumber}`,
          nationalId: `${bh.input.body.nationalId}`,
          accidentDate: `${bh.input.body.accidentDate}`,
          policyExpiryDate: `${bh.input.body.policyExpiryDate}`,
          'accidentLiability ': `${bh.input.body.accidentLiability}`,
          IP_submittedAt: `${bh.input.body.IP_submittedAt}`,
        },
        subFlowIDs: [],
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_BZ2A6gmqvZbtzcgX(bh, parentSpanInst);
      //appendnew_next_sd_dtdh6iDOFUoSEtLq
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_dtdh6iDOFUoSEtLq',
        spanInst,
        'sd_dtdh6iDOFUoSEtLq'
      );
    }
  }

  async sd_BZ2A6gmqvZbtzcgX(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: 'https://reels-pt.neutrinos-apps.com/integration/api/runtime/sync',
        timeout: 30000,
        method: 'post',
        headers: {
          token:
            'a57ab929-c6cc-4e27-ade0-2fff862b2091.11952a0ec429c84cb0157e4c162ffb71e378f6b50c07e6f4bb4b55c2f45e1064',
          'Content-Type': 'application/json',
        },
        followRedirects: true,
        cookies: undefined,
        authType: undefined,
        body: bh.local.body,
        paytoqs: false,
        proxyConfig: undefined,
        tlsConfig: undefined,
        ret: 'json',
        params: {},
        username: undefined,
        password: undefined,
        token: undefined,
        useQuerystring: false,
      };
      requestOptions.rejectUnauthorized = false;
      requestOptions.tlsConfig = undefined;
      requestOptions.proxyConfig = undefined;
      let responseMsg: any = await this.sdService.httpRequest(
        requestOptions.url,
        requestOptions.timeout,
        requestOptions.method,
        requestOptions.headers,
        requestOptions.followRedirects,
        requestOptions.cookies,
        requestOptions.authType,
        requestOptions.body,
        requestOptions.paytoqs,
        requestOptions.proxyConfig,
        requestOptions.tlsConfig,
        requestOptions.ret,
        requestOptions.params,
        requestOptions.rejectUnauthorized,
        requestOptions.username,
        requestOptions.password,
        requestOptions.token
      );

      bh.local.results = responseMsg;
      bh = await this.sd_GoJqWjAiqhe0rqq6(bh, parentSpanInst);
      //appendnew_next_sd_BZ2A6gmqvZbtzcgX
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_BZ2A6gmqvZbtzcgX');
    }
  }

  async sd_GoJqWjAiqhe0rqq6(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_GoJqWjAiqhe0rqq6',
      parentSpanInst
    );
    try {
      bh.local.status = 200;
      this.tracerService.sendData(spanInst, bh);
      await this.sd_5fpIdrngZxcCBXOr(bh, parentSpanInst);
      //appendnew_next_sd_GoJqWjAiqhe0rqq6
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_GoJqWjAiqhe0rqq6',
        spanInst,
        'sd_GoJqWjAiqhe0rqq6'
      );
    }
  }

  async sd_5fpIdrngZxcCBXOr(bh, parentSpanInst) {
    try {
      bh.web.res.status(bh.local.status).send(bh.local.results.payload.result);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_5fpIdrngZxcCBXOr');
    }
  }

  async sd_8KaANeXITlTsuDhu(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_8KaANeXITlTsuDhu',
      parentSpanInst
    );
    try {
      bh.local.status = 500;
      bh.local.results = { error: 'Internal error' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_5fpIdrngZxcCBXOr(bh, parentSpanInst);
      //appendnew_next_sd_8KaANeXITlTsuDhu
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_8KaANeXITlTsuDhu',
        spanInst,
        'sd_8KaANeXITlTsuDhu'
      );
    }
  }

  //appendnew_node

  // error_handler_slot
  private async errorHandler(
    bh,
    e,
    src,
    parentSpanInst?,
    functionName?
  ): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    bh.errorFunName = functionName;
    this.tracerService.sendData(parentSpanInst, bh, true);
    if (
      false ||
      (await this.sd_m4yVodYrx1fEfHJO(bh, parentSpanInst))
      /*appendnew_next_Catch*/
    ) {
      return bh;
    } else {
      if (bh.web.next) {
        bh.web.next(e);
      } else {
        throw e;
      }
    }
  }
  async sd_m4yVodYrx1fEfHJO(bh, parentSpanInst) {
    const catchConnectedNodes = ['sd_8KaANeXITlTsuDhu', 'sd_5fpIdrngZxcCBXOr'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_8KaANeXITlTsuDhu(bh, parentSpanInst);
    //appendnew_next_sd_m4yVodYrx1fEfHJO
    return true;
  }
  //appendnew_flow_execute_rules_Catch
}
