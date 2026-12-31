'use client';

import React from 'react';
import Giscus from "@giscus/react";

const GiscusComments = () => {
    return (
        <Giscus
            id="comments"
            repo="homayounmmdy/itshomayoun"
            repoId="R_kgDOT9uvsA"
            category="Announcements"
            categoryId="DIC_kwDOT9uvsM4DO1mw"
            mapping="pathname"
            reactionsEnabled="1"
            emitMetadata="0"
            inputPosition="top"
            theme="preferred_color_scheme"
            lang="fa"
            loading="lazy"
        />
    );
};

export default GiscusComments;