import { HttpModuleAsyncOptions } from "@nestjs/axios";
import { ApiSettingsModule } from "../../api-settings/api-settings.module";
import { ApiSettingsService } from "../../api-settings/api-settings.service";

export const AxiosConfig : HttpModuleAsyncOptions = {
    imports: [ApiSettingsModule],
    inject: [ApiSettingsService],
    useFactory: async (settings: ApiSettingsService) => ({
        timeout: await settings.httpTimeout(30000),
        maxRedirects: await settings.httpMaxRedirects(5),
    }),
}