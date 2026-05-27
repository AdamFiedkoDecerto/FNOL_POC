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
import { GenericRDBMSOperations } from '../utils/ndefault-sql/ExecuteSql/GenericRDBMSOperations'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class get_fnol_check {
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
    this.serviceName = 'get_fnol_check';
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
      instance = new get_fnol_check(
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
    //appendnew_flow_get_fnol_check_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: get_fnol_check');
    //appendnew_flow_get_fnol_check_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: get_fnol_check');

    this.app['get'](
      `${this.serviceBasePath}/fnol/dublicate-check`,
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
          bh = await this.sd_3D0RfVG7N73yS2ST(bh, parentSpanInst);
          //appendnew_next_sd_HTwM7qeAHKB4TbJr
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_HTwM7qeAHKB4TbJr');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_get_fnol_check_HttpIn
  }
  //   service flows_get_fnol_check

  //appendnew_flow_get_fnol_check_start

  async sd_3D0RfVG7N73yS2ST(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_3D0RfVG7N73yS2ST',
      parentSpanInst
    );
    try {
      bh.local.checkQuery = `SELECT * FROM fnol_submissions WHERE accident_number = '${bh.input.query.accidentNumber}' AND claimant_national_id = '${bh.input.query.nationalId}' LIMIT 1`;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_DZ3v2wdSB3SCqCWe(bh, parentSpanInst);
      //appendnew_next_sd_3D0RfVG7N73yS2ST
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_3D0RfVG7N73yS2ST',
        spanInst,
        'sd_3D0RfVG7N73yS2ST'
      );
    }
  }

  async sd_DZ3v2wdSB3SCqCWe(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_DZ3v2wdSB3SCqCWe',
      parentSpanInst
    );
    try {
      let configObj = this.sdService.getConfigObj(
        'db-config',
        'sd_yoN4ho2PiMhoUiqx'
      );
      let connectionName;
      if (
        configObj &&
        configObj.hasOwnProperty('dbOption') &&
        configObj.dbOption.hasOwnProperty('name')
      ) {
        connectionName = configObj.dbOption.name;
      } else {
        throw new Error('Cannot find the selected config name');
      }
      let params = [];
      params = params ? params : [];
      bh.local.queryResults = await new GenericRDBMSOperations().executeSQL(
        connectionName,
        bh.local.checkQuery,
        params
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_qguDTJCATBEtjPZp(bh, parentSpanInst);
      //appendnew_next_sd_DZ3v2wdSB3SCqCWe
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_DZ3v2wdSB3SCqCWe',
        spanInst,
        'sd_DZ3v2wdSB3SCqCWe'
      );
    }
  }

  async sd_qguDTJCATBEtjPZp(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_qguDTJCATBEtjPZp',
      parentSpanInst
    );
    try {
      bh.local.status = 200;
      const queryResults = bh.local.queryResults[0];
      bh.local.results = {
        isUnique: queryResults ? false : true,
        existingSubmission: queryResults ? bh.local.queryResults[0] : null,
      };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_KCUtrxdo3eJCp03f(bh, parentSpanInst);
      //appendnew_next_sd_qguDTJCATBEtjPZp
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_qguDTJCATBEtjPZp',
        spanInst,
        'sd_qguDTJCATBEtjPZp'
      );
    }
  }

  async sd_KCUtrxdo3eJCp03f(bh, parentSpanInst) {
    try {
      bh.web.res.set({ 'Content-Type': 'application/json' });

      bh.web.res.status(bh.local.status).send(bh.local.results);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_KCUtrxdo3eJCp03f');
    }
  }

  async sd_jE4YOLca92WjxcB3(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_jE4YOLca92WjxcB3',
      parentSpanInst
    );
    try {
      bh.local.status = 500;
      bh.local.results = { error: 'Internal error' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_KCUtrxdo3eJCp03f(bh, parentSpanInst);
      //appendnew_next_sd_jE4YOLca92WjxcB3
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_jE4YOLca92WjxcB3',
        spanInst,
        'sd_jE4YOLca92WjxcB3'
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
      (await this.sd_Bd6b8iW8jeDqmtGV(bh, parentSpanInst))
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
  async sd_Bd6b8iW8jeDqmtGV(bh, parentSpanInst) {
    const catchConnectedNodes = ['sd_jE4YOLca92WjxcB3', 'sd_KCUtrxdo3eJCp03f'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_jE4YOLca92WjxcB3(bh, parentSpanInst);
    //appendnew_next_sd_Bd6b8iW8jeDqmtGV
    return true;
  }
  //appendnew_flow_get_fnol_check_Catch
}
