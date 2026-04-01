import { Injectable } from '@nestjs/common';
import { XMLBuilder } from 'fast-xml-parser';

@Injectable()
export class XmlConvertService {
    private readonly builder = new XMLBuilder({
        ignoreAttributes: false,
        format: true,
        suppressEmptyNode: true,
    })

    toXml(rootName: string, payload: any): string {
        const xml  = this.builder.build({ [rootName]: payload });
        return xml;
    }
}
